
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// Validar a hierarquia dos locais
async function validarLocalPai(localPaiID, localIDExcluir = null) {
    if (localPaiID === null || localPaiID === undefined || localPaiID === '') {
        return true;
    }

    let atual = Number(localPaiID);
    const visitados = new Set();

    while (atual !== null) {
        if (!Number.isInteger(atual) || atual <= 0) {
            return false;
        }

        if (atual === localIDExcluir || visitados.has(atual)) {
            return false;
        }

        visitados.add(atual);

        const [locais] = await pool.query(
            `SELECT local_ID, local_pai_ID
             FROM LocalArmazenamento
             WHERE local_ID = ?`,
            [atual]
        );

        if (locais.length === 0) {
            return false;
        }

        atual = locais[0].local_pai_ID;
    }

    return true;
}

// Validar capacidade e respetiva unidade
function validarCapacidade(capacidade, unidade) {
    const temCapacidade = capacidade !== null &&
        capacidade !== undefined && capacidade !== '';

    const temUnidade = unidade !== null &&
        unidade !== undefined && String(unidade).trim() !== '';

    if (temCapacidade !== temUnidade) {
        return false;
    }

    if (temCapacidade) {
        const valor = Number(capacidade);

        if (!Number.isFinite(valor) || valor <= 0) {
            return false;
        }

        if (String(unidade).trim().length > 30) {
            return false;
        }
    }

    return true;
}



// Ler uma linha CSV, respeitando campos entre aspas
function analisarLinhaCSV(linha) {
    const campos = [];
    let campo = '';
    let dentroAspas = false;

    for (let i = 0; i < linha.length; i++) {
        const caractere = linha[i];

        if (caractere === '"') {
            if (dentroAspas && linha[i + 1] === '"') {
                campo += '"';
                i++;
            } else {
                dentroAspas = !dentroAspas;
            }
        } else if (caractere === ';' && !dentroAspas) {
            campos.push(campo.trim());
            campo = '';
        } else {
            campo += caractere;
        }
    }

    campos.push(campo.trim());
    return campos;
}

// Converter o conteúdo CSV em registos
function converterCSV(conteudo) {
    const linhas = conteudo
        .replace(/^\uFEFF/, '')
        .split(/\r?\n/)
        .filter(linha => linha.trim() !== '');

    if (linhas.length < 2) {
        throw new Error('O CSV não contém registos para importar.');
    }

    const cabecalhos = analisarLinhaCSV(linhas[0]);

    const obrigatorios = [
        'codigo_local',
        'nome',
        'tipo_local',
        'capacidade_maxima',
        'unidade_capacidade',
        'temperatura_min',
        'temperatura_max',
        'descricao',
        'local_pai_nome'
    ];

    for (const coluna of obrigatorios) {
        if (!cabecalhos.includes(coluna)) {
            throw new Error(`Falta a coluna obrigatória: ${coluna}`);
        }
    }

    return linhas.slice(1).map((linha, indice) => {
        const valores = analisarLinhaCSV(linha);
        const registo = {};

        cabecalhos.forEach((cabecalho, i) => {
            registo[cabecalho] = valores[i] ?? '';
        });

        registo.linha_csv = indice + 2;
        return registo;
    });
}


// Consultar todos os locais e respetivos locais superiores
router.get('/', async (req, res) => {
    try {
        const [locais] = await pool.query(
            `SELECT
                l.local_ID,
                l.nome,
                l.tipo_local,
                l.local_pai_ID,
                pai.nome AS local_superior,
                l.capacidade_maxima,
                l.unidade_capacidade,
                l.temperatura_min,
                l.temperatura_max,
                l.descricao
             FROM LocalArmazenamento l
             LEFT JOIN LocalArmazenamento pai
                ON l.local_pai_ID = pai.local_ID
             ORDER BY l.local_ID`
        );

        res.json(locais);

    } catch (erro) {
        console.error('Erro ao consultar locais:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar locais de armazenamento.'
        });
    }
});


// Importar locais através de CSV (apenas administrador)
router.post(
    '/importar',
    autorizarAdmin,
    express.text({
        type: ['text/csv', 'text/plain'],
        limit: '1mb'
    }),
    async (req, res) => {
        let ligacao;

        try {
            if (typeof req.body !== 'string' || !req.body.trim()) {
                return res.status(400).json({
                    mensagem: 'Não foi recebido conteúdo CSV.'
                });
            }

            const registos = converterCSV(req.body);

            // Validar os registos antes de iniciar a importação
            const nomes = new Set();

            for (const local of registos) {
                local.nome = local.nome.trim();
                local.tipo_local = local.tipo_local.trim();

                if (!local.nome || !local.tipo_local) {
                    throw new Error(
                        `Linha ${local.linha_csv}: nome e tipo_local são obrigatórios.`
                    );
                }

                const chave = local.nome.toLowerCase();

                if (nomes.has(chave)) {
                    throw new Error(
                        `Linha ${local.linha_csv}: o nome "${local.nome}" está repetido no CSV.`
                    );
                }

                nomes.add(chave);

                const capacidade = local.capacidade_maxima || null;
                const unidade = local.unidade_capacidade || null;

                if (!validarCapacidade(capacidade, unidade)) {
                    throw new Error(
                        `Linha ${local.linha_csv}: capacidade e unidade inválidas ou incompletas.`
                    );
                }

                for (const campo of [
                    'temperatura_min',
                    'temperatura_max'
                ]) {
                    if (
                        local[campo] !== '' &&
                        !Number.isFinite(Number(local[campo]))
                    ) {
                        throw new Error(
                            `Linha ${local.linha_csv}: ${campo} tem de ser numérico.`
                        );
                    }
                }

                if (
                    local.temperatura_min !== '' &&
                    local.temperatura_max !== '' &&
                    Number(local.temperatura_min) >
                    Number(local.temperatura_max)
                ) {
                    throw new Error(
                        `Linha ${local.linha_csv}: a temperatura mínima não pode ser superior à máxima.`
                    );
                }
            }

            ligacao = await pool.getConnection();
            await ligacao.beginTransaction();

            const importados = [];
            const ignorados = [];
            const locaisConhecidos = new Map();

            // Obter locais que já existem na base de dados
            const [existentes] = await ligacao.query(
                'SELECT local_ID, nome FROM LocalArmazenamento'
            );

            for (const local of existentes) {
                locaisConhecidos.set(
                    local.nome.toLowerCase(),
                    local.local_ID
                );
            }

            // Processar primeiro os locais principais e depois os subordinados
            const pendentes = [...registos];

            while (pendentes.length > 0) {
                let houveProgresso = false;

                for (let i = pendentes.length - 1; i >= 0; i--) {
                    const local = pendentes[i];

                    const nomePai = local.local_pai_nome.trim();
                    let localPaiID = null;

                    if (nomePai) {
                        localPaiID = locaisConhecidos.get(
                            nomePai.toLowerCase()
                        );

                        if (!localPaiID) {
                            continue;
                        }
                    }

                    const chave = local.nome.toLowerCase();
                    const localExistente = locaisConhecidos.get(chave);

                    if (localExistente) {
                        ignorados.push({
                            nome: local.nome,
                            motivo: 'Já existe na base de dados.',
                            local_ID: localExistente
                        });
                    } else {
                        const [resultado] = await ligacao.query(
                            `INSERT INTO LocalArmazenamento
                                (nome, tipo_local, capacidade_maxima,
                                 unidade_capacidade, temperatura_min,
                                 temperatura_max, descricao, local_pai_ID)
                             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                            [
                                local.nome,
                                local.tipo_local,
                                local.capacidade_maxima || null,
                                local.unidade_capacidade || null,
                                local.temperatura_min || null,
                                local.temperatura_max || null,
                                local.descricao || null,
                                localPaiID
                            ]
                        );

                        locaisConhecidos.set(
                            chave,
                            resultado.insertId
                        );

                        importados.push({
                            codigo_local: local.codigo_local,
                            nome: local.nome,
                            local_ID: resultado.insertId
                        });
                    }

                    pendentes.splice(i, 1);
                    houveProgresso = true;
                }

                if (!houveProgresso) {
                    const nomesPendentes = pendentes.map(
                        local => local.nome
                    );

                    throw new Error(
                        'Não foi possível identificar os locais superiores de: ' +
                        nomesPendentes.join(', ')
                    );
                }
            }

            await ligacao.commit();

            res.status(200).json({
                mensagem: 'Importação de locais concluída.',
                total_registos: registos.length,
                total_importados: importados.length,
                total_ignorados: ignorados.length,
                importados,
                ignorados
            });

        } catch (erro) {
            if (ligacao) {
                await ligacao.rollback();
            }

            console.error('Erro na importação de locais:', erro.message);

            res.status(400).json({
                mensagem: erro.message || 'Erro ao importar locais.'
            });

        } finally {
            if (ligacao) {
                ligacao.release();
            }
        }
    }
);


// Criar um novo local (apenas administrador)
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const {
            nome,
            tipo_local,
            capacidade_maxima,
            unidade_capacidade,
            temperatura_min,
            temperatura_max,
            descricao,
            local_pai_ID
        } = req.body;

        if (!nome || !tipo_local) {
            return res.status(400).json({
                mensagem: 'O nome e o tipo de local são obrigatórios.'
            });
        }

        if (!validarCapacidade(capacidade_maxima, unidade_capacidade)) {
            return res.status(400).json({
                mensagem: 'Indica uma capacidade positiva e a respetiva unidade, ou deixa ambos os campos vazios.'
            });
        }

        if (
            temperatura_min != null &&
            temperatura_max != null &&
            Number(temperatura_min) > Number(temperatura_max)
        ) {
            return res.status(400).json({
                mensagem: 'A temperatura mínima não pode ser superior à máxima.'
            });
        }

        const localValido = await validarLocalPai(local_pai_ID);

        if (!localValido) {
            return res.status(400).json({
                mensagem: 'O local superior indicado não é válido.'
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO LocalArmazenamento
                (nome, tipo_local, capacidade_maxima, unidade_capacidade,
                 temperatura_min, temperatura_max, descricao, local_pai_ID)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                nome,
                tipo_local,
                capacidade_maxima ?? null,
                unidade_capacidade ? String(unidade_capacidade).trim() : null,
                temperatura_min ?? null,
                temperatura_max ?? null,
                descricao ?? null,
                local_pai_ID || null
            ]
        );

        res.status(201).json({
            mensagem: 'Local de armazenamento criado com sucesso.',
            local_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao criar local:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao criar local de armazenamento.'
        });
    }
});

// Atualizar um local (apenas administrador)
router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nome,
            tipo_local,
            capacidade_maxima,
            unidade_capacidade,
            temperatura_min,
            temperatura_max,
            descricao,
            local_pai_ID
        } = req.body;

        if (!nome || !tipo_local) {
            return res.status(400).json({
                mensagem: 'O nome e o tipo de local são obrigatórios.'
            });
        }

        if (!validarCapacidade(capacidade_maxima, unidade_capacidade)) {
            return res.status(400).json({
                mensagem: 'Indica uma capacidade positiva e a respetiva unidade, ou deixa ambos os campos vazios.'
            });
        }

        if (
            temperatura_min != null &&
            temperatura_max != null &&
            Number(temperatura_min) > Number(temperatura_max)
        ) {
            return res.status(400).json({
                mensagem: 'A temperatura mínima não pode ser superior à máxima.'
            });
        }

        const [existente] = await pool.query(
            'SELECT local_ID FROM LocalArmazenamento WHERE local_ID = ?',
            [id]
        );

        if (existente.length === 0) {
            return res.status(404).json({
                mensagem: 'Local de armazenamento não encontrado.'
            });
        }

        const localValido = await validarLocalPai(local_pai_ID, Number(id));

        if (!localValido) {
            return res.status(400).json({
                mensagem: 'O local superior indicado não é válido ou cria uma hierarquia circular.'
            });
        }

        await pool.query(
            `UPDATE LocalArmazenamento
             SET nome = ?,
                 tipo_local = ?,
                 capacidade_maxima = ?,
                 unidade_capacidade = ?,
                 temperatura_min = ?,
                 temperatura_max = ?,
                 descricao = ?,
                 local_pai_ID = ?
             WHERE local_ID = ?`,
            [
                nome,
                tipo_local,
                capacidade_maxima ?? null,
                unidade_capacidade ? String(unidade_capacidade).trim() : null,
                temperatura_min ?? null,
                temperatura_max ?? null,
                descricao ?? null,
                local_pai_ID || null,
                id
            ]
        );

        res.json({
            mensagem: 'Local de armazenamento atualizado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar local:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao atualizar local de armazenamento.'
        });
    }
});

// Eliminar um local (apenas administrador)
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const [existente] = await pool.query(
            'SELECT local_ID FROM LocalArmazenamento WHERE local_ID = ?',
            [id]
        );

        if (existente.length === 0) {
            return res.status(404).json({
                mensagem: 'Local de armazenamento não encontrado.'
            });
        }

        const [subordinados] = await pool.query(
            'SELECT local_ID FROM LocalArmazenamento WHERE local_pai_ID = ?',
            [id]
        );

        if (subordinados.length > 0) {
            return res.status(400).json({
                mensagem: 'Não é possível eliminar este local porque existem locais subordinados.'
            });
        }

        await pool.query(
            'DELETE FROM LocalArmazenamento WHERE local_ID = ?',
            [id]
        );

        res.json({
            mensagem: 'Local de armazenamento eliminado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar local:', erro.message);

        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensagem: 'Não é possível eliminar este local porque existem registos associados.'
            });
        }

        res.status(500).json({
            mensagem: 'Erro ao eliminar local de armazenamento.'
        });
    }
});

module.exports = router;

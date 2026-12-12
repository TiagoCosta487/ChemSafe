
const express = require('express');
const router = express.Router();

const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// =====================================================
// FUNÇÕES DE VALIDAÇÃO
// =====================================================

function validarID(valor) {
    const id = Number(valor);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function texto(valor, maximo = 255) {
    if (valor === null || valor === undefined) return null;
    if (typeof valor !== 'string') return null;

    const resultado = valor.trim();

    if (resultado.length === 0 || resultado.length > maximo) {
        return null;
    }

    return resultado;
}

function numeroOpcional(valor) {
    if (valor === null || valor === undefined || valor === '') {
        return null;
    }

    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : NaN;
}

function obterDadosLocal(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { erro: 'Dados do local inválidos.' };
    }

    const nome = texto(body.nome, 150);
    const tipo_local = texto(body.tipo_local, 100);
    const descricao = body.descricao == null
        ? null
        : String(body.descricao).trim();

    const capacidade_maxima = numeroOpcional(body.capacidade_maxima);
    const unidade_capacidade = body.unidade_capacidade == null
        ? null
        : texto(String(body.unidade_capacidade), 30);

    const temperatura_min = numeroOpcional(body.temperatura_min);
    const temperatura_max = numeroOpcional(body.temperatura_max);

    const local_pai_ID = body.local_pai_ID == null ||
        body.local_pai_ID === ''
        ? null
        : validarID(body.local_pai_ID);

    if (!nome) {
        return { erro: 'O nome do local é obrigatório e deve ter até 150 caracteres.' };
    }

    if (!tipo_local) {
        return { erro: 'O tipo de local é obrigatório.' };
    }

    if (descricao !== null && descricao.length > 2000) {
        return { erro: 'A descrição não pode exceder 2000 caracteres.' };
    }

    if (
        capacidade_maxima !== null &&
        (!Number.isFinite(capacidade_maxima) || capacidade_maxima <= 0)
    ) {
        return { erro: 'A capacidade máxima deve ser um número positivo.' };
    }

    if (
        (capacidade_maxima === null && unidade_capacidade !== null) ||
        (capacidade_maxima !== null && !unidade_capacidade)
    ) {
        return { erro: 'A capacidade máxima e a respetiva unidade devem ser indicadas em conjunto.' };
    }

    if (
        temperatura_min !== null &&
        !Number.isFinite(temperatura_min)
    ) {
        return { erro: 'A temperatura mínima é inválida.' };
    }

    if (
        temperatura_max !== null &&
        !Number.isFinite(temperatura_max)
    ) {
        return { erro: 'A temperatura máxima é inválida.' };
    }

    if (
        temperatura_min !== null &&
        temperatura_max !== null &&
        temperatura_min > temperatura_max
    ) {
        return { erro: 'A temperatura mínima não pode ser superior à máxima.' };
    }

    if (body.local_pai_ID != null &&
        body.local_pai_ID !== '' &&
        !local_pai_ID) {
        return { erro: 'O local hierarquicamente superior é inválido.' };
    }

    return {
        dados: {
            nome,
            tipo_local,
            capacidade_maxima,
            unidade_capacidade,
            temperatura_min,
            temperatura_max,
            descricao,
            local_pai_ID
        }
    };
}

// Verifica a cadeia hierárquica para impedir ciclos.
// Exemplo proibido: A é pai de B e B passa a ser pai de A.
async function validarHierarquia(conn, local_ID, local_pai_ID) {
    if (!local_pai_ID) return null;

    if (local_ID && local_ID === local_pai_ID) {
        return 'Um local não pode ser pai de si próprio.';
    }

    let atual = local_pai_ID;
    const visitados = new Set();

    while (atual) {
        if (local_ID && atual === local_ID) {
            return 'Esta alteração criaria um ciclo na hierarquia dos locais.';
        }

        if (visitados.has(atual)) {
            return 'Foi encontrada uma hierarquia circular já existente.';
        }

        visitados.add(atual);

        const [linhas] = await conn.query(
            `SELECT local_ID, local_pai_ID
             FROM LocalArmazenamento
             WHERE local_ID = ?
             LIMIT 1`,
            [atual]
        );

        if (linhas.length === 0) {
            return 'O local hierarquicamente superior não existe.';
        }

        atual = linhas[0].local_pai_ID;
    }

    return null;
}

// =====================================================
// CONSULTAR LOCAIS
// =====================================================

// Todos os utilizadores autenticados podem consultar
// a estrutura dos locais de armazenamento.
router.get('/', async (req, res) => {
    try {
        const [locais] = await pool.query(`
            SELECT
                l.local_ID,
                l.nome,
                l.tipo_local,
                l.capacidade_maxima,
                l.unidade_capacidade,
                l.temperatura_min,
                l.temperatura_max,
                l.descricao,
                l.local_pai_ID,
                pai.nome AS local_pai_nome
            FROM LocalArmazenamento l
            LEFT JOIN LocalArmazenamento pai
                ON l.local_pai_ID = pai.local_ID
            ORDER BY
                COALESCE(pai.nome, l.nome),
                l.nome
        `);

        return res.json(locais);

    } catch (erro) {
        console.error('Erro ao consultar locais:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar locais de armazenamento.'
        });
    }
});

// =====================================================
// CRIAR LOCAL
// =====================================================

router.post('/', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();

    try {
        const validacao = obterDadosLocal(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        await conn.beginTransaction();

        const erroHierarquia = await validarHierarquia(
            conn,
            null,
            dados.local_pai_ID
        );

        if (erroHierarquia) {
            await conn.rollback();

            return res.status(400).json({
                mensagem: erroHierarquia
            });
        }

        const [duplicados] = await conn.query(
            `SELECT local_ID
             FROM LocalArmazenamento
             WHERE LOWER(nome) = LOWER(?)
             LIMIT 1`,
            [dados.nome]
        );

        if (duplicados.length > 0) {
            await conn.rollback();

            return res.status(409).json({
                mensagem: 'Já existe um local com esse nome.'
            });
        }

        const [resultado] = await conn.query(`
            INSERT INTO LocalArmazenamento
            (
                nome,
                tipo_local,
                capacidade_maxima,
                unidade_capacidade,
                temperatura_min,
                temperatura_max,
                descricao,
                local_pai_ID
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            dados.nome,
            dados.tipo_local,
            dados.capacidade_maxima,
            dados.unidade_capacidade,
            dados.temperatura_min,
            dados.temperatura_max,
            dados.descricao,
            dados.local_pai_ID
        ]);

        await conn.commit();

        return res.status(201).json({
            mensagem: 'Local criado com sucesso.',
            local_ID: resultado.insertId
        });

    } catch (erro) {
        await conn.rollback();
        console.error('Erro ao criar local:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao criar local de armazenamento.'
        });

    } finally {
        conn.release();
    }
});

// =====================================================
// ATUALIZAR LOCAL
// =====================================================

router.put('/:id', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();

    try {
        const local_ID = validarID(req.params.id);

        if (!local_ID) {
            return res.status(400).json({
                mensagem: 'ID de local inválido.'
            });
        }

        const validacao = obterDadosLocal(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        await conn.beginTransaction();

        const [existentes] = await conn.query(
            `SELECT local_ID
             FROM LocalArmazenamento
             WHERE local_ID = ?
             FOR UPDATE`,
            [local_ID]
        );

        if (existentes.length === 0) {
            await conn.rollback();

            return res.status(404).json({
                mensagem: 'Local não encontrado.'
            });
        }

        const erroHierarquia = await validarHierarquia(
            conn,
            local_ID,
            dados.local_pai_ID
        );

        if (erroHierarquia) {
            await conn.rollback();

            return res.status(400).json({
                mensagem: erroHierarquia
            });
        }

        const [duplicados] = await conn.query(
            `SELECT local_ID
             FROM LocalArmazenamento
             WHERE LOWER(nome) = LOWER(?)
               AND local_ID <> ?
             LIMIT 1`,
            [dados.nome, local_ID]
        );

        if (duplicados.length > 0) {
            await conn.rollback();

            return res.status(409).json({
                mensagem: 'Já existe outro local com esse nome.'
            });
        }

        await conn.query(`
            UPDATE LocalArmazenamento
            SET
                nome = ?,
                tipo_local = ?,
                capacidade_maxima = ?,
                unidade_capacidade = ?,
                temperatura_min = ?,
                temperatura_max = ?,
                descricao = ?,
                local_pai_ID = ?
            WHERE local_ID = ?
        `, [
            dados.nome,
            dados.tipo_local,
            dados.capacidade_maxima,
            dados.unidade_capacidade,
            dados.temperatura_min,
            dados.temperatura_max,
            dados.descricao,
            dados.local_pai_ID,
            local_ID
        ]);

        await conn.commit();

        return res.json({
            mensagem: 'Local atualizado com sucesso.'
        });

    } catch (erro) {
        await conn.rollback();
        console.error('Erro ao atualizar local:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar local.'
        });

    } finally {
        conn.release();
    }
});

// =====================================================
// ELIMINAR LOCAL
// =====================================================

// Não permitir eliminar locais que tenham sublocais.
// A base de dados também pode impedir a eliminação
// se existirem registos de armazenamento associados.
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const local_ID = validarID(req.params.id);

        if (!local_ID) {
            return res.status(400).json({
                mensagem: 'ID de local inválido.'
            });
        }

        const [filhos] = await pool.query(
            `SELECT local_ID
             FROM LocalArmazenamento
             WHERE local_pai_ID = ?
             LIMIT 1`,
            [local_ID]
        );

        if (filhos.length > 0) {
            return res.status(409).json({
                mensagem: 'Não é possível eliminar este local porque contém sublocais.'
            });
        }

        const [resultado] = await pool.query(
            `DELETE FROM LocalArmazenamento
             WHERE local_ID = ?`,
            [local_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Local não encontrado.'
            });
        }

        return res.json({
            mensagem: 'Local eliminado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar local:', erro);

        // Uma FK pode impedir a eliminação quando o local
        // ainda está associado a entradas de armazenamento.
        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensagem: 'Não é possível eliminar o local porque ainda tem registos associados.'
            });
        }

        return res.status(500).json({
            mensagem: 'Erro ao eliminar local.'
        });
    }
});

// =====================================================
// IMPORTAR LOCAIS A PARTIR DE CSV
// =====================================================

// O CSV utiliza ponto e vírgula como separador.
// Colunas esperadas:
// codigo_local;nome;tipo_local;capacidade_maxima;
// unidade_capacidade;temperatura_min;temperatura_max;
// descricao;local_pai_nome

function analisarCSV(linha) {
    const campos = [];
    let atual = '';
    let dentroAspas = false;

    for (let i = 0; i < linha.length; i++) {
        const caracter = linha[i];

        if (caracter === '"') {
            if (dentroAspas && linha[i + 1] === '"') {
                atual += '"';
                i++;
            } else {
                dentroAspas = !dentroAspas;
            }
        } else if (caracter === ';' && !dentroAspas) {
            campos.push(atual.trim());
            atual = '';
        } else {
            atual += caracter;
        }
    }

    campos.push(atual.trim());
    return campos;
}

function converterCSV(textoCSV) {
    const linhas = textoCSV
        .replace(/^\uFEFF/, '')
        .split(/\r?\n/)
        .filter(linha => linha.trim() !== '');

    if (linhas.length < 2) {
        return { erro: 'O CSV não contém linhas de dados.' };
    }

    const cabecalhos = analisarCSV(linhas[0])
        .map(c => c.toLowerCase());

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

    const indices = {};

    for (const coluna of obrigatorios) {
        indices[coluna] = cabecalhos.indexOf(coluna);

        if (indices[coluna] === -1) {
            return {
                erro: `Falta a coluna obrigatória "${coluna}" no CSV.`
            };
        }
    }

    const registos = [];

    for (let i = 1; i < linhas.length; i++) {
        const valores = analisarCSV(linhas[i]);

        if (valores.length !== cabecalhos.length) {
            return {
                erro: `A linha ${i + 1} tem um número incorreto de colunas.`
            };
        }

        const obter = coluna => valores[indices[coluna]];

        registos.push({
            codigo_local: obter('codigo_local'),
            nome: obter('nome'),
            tipo_local: obter('tipo_local'),
            capacidade_maxima: obter('capacidade_maxima'),
            unidade_capacidade: obter('unidade_capacidade'),
            temperatura_min: obter('temperatura_min'),
            temperatura_max: obter('temperatura_max'),
            descricao: obter('descricao'),
            local_pai_nome: obter('local_pai_nome')
        });
    }

    return { registos };
}

router.post('/importar', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();

    try {
        const csv = req.body?.csv;

        if (typeof csv !== 'string' || csv.length === 0) {
            return res.status(400).json({
                mensagem: 'Envia o conteúdo CSV no campo "csv".'
            });
        }

        if (Buffer.byteLength(csv, 'utf8') > 1024 * 1024) {
            return res.status(413).json({
                mensagem: 'O CSV não pode exceder 1 MB.'
            });
        }

        const conversao = converterCSV(csv);

        if (conversao.erro) {
            return res.status(400).json({
                mensagem: conversao.erro
            });
        }

        const registos = conversao.registos;
        const nomesCSV = new Set();

        for (const registo of registos) {
            const nomeNormalizado = registo.nome.toLowerCase();

            if (!registo.nome || !registo.tipo_local) {
                return res.status(400).json({
                    mensagem: 'Todos os locais têm de ter nome e tipo.'
                });
            }

            if (nomesCSV.has(nomeNormalizado)) {
                return res.status(400).json({
                    mensagem: `O CSV contém o nome duplicado "${registo.nome}".`
                });
            }

            nomesCSV.add(nomeNormalizado);

            const capacidade = numeroOpcional(registo.capacidade_maxima);
            const tempMin = numeroOpcional(registo.temperatura_min);
            const tempMax = numeroOpcional(registo.temperatura_max);

            if (
                capacidade !== null &&
                (!Number.isFinite(capacidade) || capacidade <= 0)
            ) {
                return res.status(400).json({
                    mensagem: `Capacidade inválida no local "${registo.nome}".`
                });
            }

            if (
                (capacidade === null && registo.unidade_capacidade) ||
                (capacidade !== null && !registo.unidade_capacidade)
            ) {
                return res.status(400).json({
                    mensagem: `Capacidade e unidade têm de ser indicadas em conjunto no local "${registo.nome}".`
                });
            }

            if (
                (tempMin !== null && !Number.isFinite(tempMin)) ||
                (tempMax !== null && !Number.isFinite(tempMax)) ||
                (tempMin !== null && tempMax !== null && tempMin > tempMax)
            ) {
                return res.status(400).json({
                    mensagem: `Intervalo de temperatura inválido no local "${registo.nome}".`
                });
            }
        }

        await conn.beginTransaction();

        const [locaisExistentes] = await conn.query(`
            SELECT local_ID, nome
            FROM LocalArmazenamento
        `);

        const mapaLocais = new Map(
            locaisExistentes.map(local => [
                local.nome.toLowerCase(),
                local.local_ID
            ])
        );

        const pendentes = registos.map(registo => ({ ...registo }));
        let importados = 0;
        let ignorados = 0;

        // Repetir a resolução dos pais enquanto houver progresso.
        // Assim, o CSV não precisa de estar ordenado por hierarquia.
        let houveProgresso = true;

        while (pendentes.length > 0 && houveProgresso) {
            houveProgresso = false;

            for (let i = pendentes.length - 1; i >= 0; i--) {
                const registo = pendentes[i];
                const chaveNome = registo.nome.toLowerCase();

                if (mapaLocais.has(chaveNome)) {
                    pendentes.splice(i, 1);
                    ignorados++;
                    houveProgresso = true;
                    continue;
                }

                let local_pai_ID = null;

                if (registo.local_pai_nome) {
                    const pai = mapaLocais.get(
                        registo.local_pai_nome.toLowerCase()
                    );

                    if (!pai) continue;
                    local_pai_ID = pai;
                }

                const capacidade = numeroOpcional(registo.capacidade_maxima);
                const tempMin = numeroOpcional(registo.temperatura_min);
                const tempMax = numeroOpcional(registo.temperatura_max);

                const [resultado] = await conn.query(`
                    INSERT INTO LocalArmazenamento
                    (
                        nome,
                        tipo_local,
                        capacidade_maxima,
                        unidade_capacidade,
                        temperatura_min,
                        temperatura_max,
                        descricao,
                        local_pai_ID
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                `, [
                    registo.nome,
                    registo.tipo_local,
                    capacidade,
                    registo.unidade_capacidade || null,
                    tempMin,
                    tempMax,
                    registo.descricao || null,
                    local_pai_ID
                ]);

                mapaLocais.set(chaveNome, resultado.insertId);
                pendentes.splice(i, 1);
                importados++;
                houveProgresso = true;
            }
        }

        if (pendentes.length > 0) {
            await conn.rollback();

            return res.status(400).json({
                mensagem: 'Não foi possível resolver todos os locais ou os respetivos pais. Nenhum registo foi importado.',
                locais_pendentes: pendentes.map(l => l.nome)
            });
        }

        await conn.commit();

        return res.status(201).json({
            mensagem: 'Importação concluída.',
            importados,
            ignorados
        });

    } catch (erro) {
        await conn.rollback();
        console.error('Erro ao importar locais:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao importar locais.'
        });

    } finally {
        conn.release();
    }
});

module.exports = router;

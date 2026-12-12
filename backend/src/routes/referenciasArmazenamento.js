
const express = require('express');
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const router = express.Router();

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

// Validar identificadores recebidos através do URL.
function validarID(valor) {
    const id = Number(valor);

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

// Confirmar que um campo obrigatório contém texto.
function textoValido(valor) {
    return typeof valor === 'string' &&
        valor.trim().length > 0;
}

// Validar uma data no formato AAAA-MM-DD.
// A verificação impede datas inexistentes, como 31 de fevereiro.
function validarData(data) {
    if (
        typeof data !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
        return false;
    }

    const [ano, mes, dia] = data.split('-').map(Number);

    const dataVerificada = new Date(
        Date.UTC(ano, mes - 1, dia)
    );

    return (
        dataVerificada.getUTCFullYear() === ano &&
        dataVerificada.getUTCMonth() === mes - 1 &&
        dataVerificada.getUTCDate() === dia
    );
}

// Aceitar apenas endereços HTTP ou HTTPS válidos.
// Não aceitar protocolos como javascript: ou file:.
function validarURL(valor) {
    if (!textoValido(valor)) {
        return false;
    }

    try {
        const endereco = new URL(valor.trim());

        return (
            endereco.protocol === 'http:' ||
            endereco.protocol === 'https:'
        );
    } catch {
        return false;
    }
}

// Validar e normalizar os dados de uma referência.
function obterDadosReferencia(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            erro: 'Os dados enviados são inválidos.'
        };
    }

    const local_ID = validarID(body.local_ID);

    const entidade = typeof body.entidade === 'string'
        ? body.entidade.trim()
        : '';

    const titulo = typeof body.titulo === 'string'
        ? body.titulo.trim()
        : '';

    const url = typeof body.url === 'string'
        ? body.url.trim()
        : '';

    const secao = body.secao == null
        ? null
        : String(body.secao).trim() || null;

    const recomendacao = typeof body.recomendacao === 'string'
        ? body.recomendacao.trim()
        : '';

    const data_consulta = body.data_consulta;

    if (!local_ID) {
        return {
            erro: 'O ID do local é inválido.'
        };
    }

    if (
        !textoValido(entidade) ||
        !textoValido(titulo) ||
        !textoValido(recomendacao) ||
        !textoValido(url) ||
        !data_consulta
    ) {
        return {
            erro: 'Preenche todos os campos obrigatórios.'
        };
    }

    if (!validarURL(url)) {
        return {
            erro: 'O endereço da referência deve ser um URL HTTP ou HTTPS válido.'
        };
    }

    if (!validarData(data_consulta)) {
        return {
            erro: 'A data de consulta deve ser uma data válida no formato AAAA-MM-DD.'
        };
    }

    return {
        dados: {
            local_ID,
            entidade,
            titulo,
            url,
            secao,
            recomendacao,
            data_consulta
        }
    };
}

// Confirmar que o local associado existe.
async function localExiste(local_ID) {
    const [locais] = await pool.query(
        `SELECT local_ID
         FROM LocalArmazenamento
         WHERE local_ID = ?
         LIMIT 1`,
        [local_ID]
    );

    return locais.length > 0;
}

// =====================================================
// CONSULTAR TODAS AS REFERÊNCIAS
// =====================================================

// Qualquer utilizador autenticado pode consultar
// as referências técnicas dos locais.
router.get('/', async (req, res) => {
    try {
        const [referencias] = await pool.query(`
            SELECT
                r.referencia_ID,
                r.local_ID,
                l.nome AS local,
                r.entidade,
                r.titulo,
                r.url,
                r.secao,
                r.recomendacao,
                r.data_consulta
            FROM ReferenciaArmazenamento r
            INNER JOIN LocalArmazenamento l
                ON r.local_ID = l.local_ID
            ORDER BY l.nome, r.referencia_ID
        `);

        return res.json(referencias);

    } catch (erro) {
        console.error('Erro ao consultar referências:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar referências de armazenamento.'
        });
    }
});

// =====================================================
// CONSULTAR REFERÊNCIAS DE UM LOCAL
// =====================================================

router.get('/local/:id', async (req, res) => {
    try {
        const local_ID = validarID(req.params.id);

        if (!local_ID) {
            return res.status(400).json({
                mensagem: 'ID de local inválido.'
            });
        }

        const [referencias] = await pool.query(`
            SELECT
                referencia_ID,
                local_ID,
                entidade,
                titulo,
                url,
                secao,
                recomendacao,
                data_consulta
            FROM ReferenciaArmazenamento
            WHERE local_ID = ?
            ORDER BY referencia_ID
        `, [local_ID]);

        return res.json(referencias);

    } catch (erro) {
        console.error('Erro ao consultar referências do local:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar referências do local.'
        });
    }
});

// =====================================================
// ADICIONAR REFERÊNCIA
// =====================================================

// Apenas o administrador pode registar novas fontes técnicas.
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const resultadoValidacao = obterDadosReferencia(req.body);

        if (resultadoValidacao.erro) {
            return res.status(400).json({
                mensagem: resultadoValidacao.erro
            });
        }

        const dados = resultadoValidacao.dados;

        if (!(await localExiste(dados.local_ID))) {
            return res.status(404).json({
                mensagem: 'O local de armazenamento indicado não existe.'
            });
        }

        const [resultado] = await pool.query(`
            INSERT INTO ReferenciaArmazenamento
            (
                local_ID,
                entidade,
                titulo,
                url,
                secao,
                recomendacao,
                data_consulta
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            dados.local_ID,
            dados.entidade,
            dados.titulo,
            dados.url,
            dados.secao,
            dados.recomendacao,
            dados.data_consulta
        ]);

        return res.status(201).json({
            mensagem: 'Referência adicionada com sucesso.',
            referencia_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao adicionar referência:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao adicionar referência.'
        });
    }
});

// =====================================================
// ATUALIZAR REFERÊNCIA
// =====================================================

// A edição permite corrigir ou atualizar uma fonte
// sem ter de eliminar e voltar a criar o registo.
router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const referencia_ID = validarID(req.params.id);

        if (!referencia_ID) {
            return res.status(400).json({
                mensagem: 'ID de referência inválido.'
            });
        }

        const resultadoValidacao = obterDadosReferencia(req.body);

        if (resultadoValidacao.erro) {
            return res.status(400).json({
                mensagem: resultadoValidacao.erro
            });
        }

        const dados = resultadoValidacao.dados;

        if (!(await localExiste(dados.local_ID))) {
            return res.status(404).json({
                mensagem: 'O local de armazenamento indicado não existe.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE ReferenciaArmazenamento
            SET
                local_ID = ?,
                entidade = ?,
                titulo = ?,
                url = ?,
                secao = ?,
                recomendacao = ?,
                data_consulta = ?
            WHERE referencia_ID = ?
        `, [
            dados.local_ID,
            dados.entidade,
            dados.titulo,
            dados.url,
            dados.secao,
            dados.recomendacao,
            dados.data_consulta,
            referencia_ID
        ]);

        // affectedRows pode ser zero quando os dados enviados
        // são iguais aos que já estavam guardados.
        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT referencia_ID
                 FROM ReferenciaArmazenamento
                 WHERE referencia_ID = ?`,
                [referencia_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Referência não encontrada.'
                });
            }
        }

        return res.json({
            mensagem: 'Referência atualizada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar referência:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar referência.'
        });
    }
});

// =====================================================
// ELIMINAR REFERÊNCIA
// =====================================================

// Apenas o administrador pode eliminar referências.
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const referencia_ID = validarID(req.params.id);

        if (!referencia_ID) {
            return res.status(400).json({
                mensagem: 'ID de referência inválido.'
            });
        }

        const [resultado] = await pool.query(
            `DELETE FROM ReferenciaArmazenamento
             WHERE referencia_ID = ?`,
            [referencia_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Referência não encontrada.'
            });
        }

        return res.json({
            mensagem: 'Referência eliminada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar referência:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao eliminar referência.'
        });
    }
});

module.exports = router;


const express = require('express');
const router = express.Router();

const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

function validarID(valor) {
    if (
        valor === null ||
        valor === undefined ||
        !/^\d+$/.test(String(valor).trim())
    ) {
        return null;
    }

    const id = Number(valor);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validarData(data) {
    if (data === null || data === undefined || data === '') {
        return true;
    }

    if (
        typeof data !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
        return false;
    }

    const [ano, mes, dia] = data.split('-').map(Number);
    const dataVerificada = new Date(Date.UTC(ano, mes - 1, dia));

    return (
        dataVerificada.getUTCFullYear() === ano &&
        dataVerificada.getUTCMonth() === mes - 1 &&
        dataVerificada.getUTCDate() === dia
    );
}

function normalizarData(data) {
    return data === '' || data === undefined ? null : data;
}

function obterDados(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { erro: 'Os dados enviados são inválidos.' };
    }

    const produto_ID = validarID(body.produto_ID);
    const local_ID = validarID(body.local_ID);

    const quantidadeTexto = String(body.quantidade ?? '').trim();
    const quantidade = Number(quantidadeTexto);

    const unidade = typeof body.unidade === 'string'
        ? body.unidade.trim()
        : '';

    const data_validade = normalizarData(body.data_validade);

    if (!produto_ID || !local_ID) {
        return {
            erro: 'Indica um produto e um local de armazenamento válidos.'
        };
    }

    if (
        quantidadeTexto === '' ||
        !Number.isFinite(quantidade) ||
        quantidade <= 0
    ) {
        return {
            erro: 'A quantidade tem de ser um número superior a zero.'
        };
    }

    if (!unidade || unidade.length > 30) {
        return {
            erro: 'Indica uma unidade válida, com até 30 caracteres.'
        };
    }

    if (!validarData(data_validade)) {
        return {
            erro: 'A data de validade não é válida.'
        };
    }

    return {
        dados: {
            produto_ID,
            local_ID,
            quantidade,
            unidade,
            data_validade
        }
    };
}

async function verificarProdutoELocal(produto_ID, local_ID) {
    const [produtos] = await pool.query(
        `SELECT produto_ID
         FROM ProdutoQuimico
         WHERE produto_ID = ? AND ativo = 1`,
        [produto_ID]
    );

    if (produtos.length === 0) {
        return {
            erro: 'O produto químico não existe ou está inativo.'
        };
    }

    const [locais] = await pool.query(
        `SELECT local_ID
         FROM LocalArmazenamento
         WHERE local_ID = ?`,
        [local_ID]
    );

    if (locais.length === 0) {
        return {
            erro: 'O local de armazenamento não foi encontrado.'
        };
    }

    return { valido: true };
}


async function consultarArmazenamento(condicao = '', parametros = []) {
    const [registos] = await pool.query(
        `SELECT
            a.armazenamento_ID,
            a.produto_ID,
            p.nome_comum AS produto,
            p.CAS,
            a.local_ID,
            l.nome AS local,
            a.quantidade,
            a.unidade,
            a.data_registo,
            a.data_validade
         FROM Armazenamento a
         INNER JOIN ProdutoQuimico p
            ON a.produto_ID = p.produto_ID
         INNER JOIN LocalArmazenamento l
            ON a.local_ID = l.local_ID
         ${condicao}
         ORDER BY p.nome_comum, l.nome`,
        parametros
    );

    return registos;
}


// =====================================================
// CONSULTAR TODO O INVENTÁRIO
// =====================================================

router.get('/', async (req, res) => {
    try {
        const registos = await consultarArmazenamento();
        return res.json(registos);

    } catch (erro) {
        console.error('Erro ao consultar armazenamento:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar o inventário.'
        });
    }
});

// =====================================================
// CONSULTAR ARMAZENAMENTO DE UM PRODUTO
// =====================================================

router.get('/produto/:id', async (req, res) => {
    try {
        const produto_ID = validarID(req.params.id);

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'O ID do produto é inválido.'
            });
        }

        const registos = await consultarArmazenamento(
            'WHERE a.produto_ID = ?',
            [produto_ID]
        );

        return res.json(registos);

    } catch (erro) {
        console.error(
            'Erro ao consultar armazenamento do produto:',
            erro
        );

        return res.status(500).json({
            mensagem: 'Erro ao consultar o armazenamento do produto.'
        });
    }
});

// =====================================================
// REGISTAR ENTRADA DE ARMAZENAMENTO
// =====================================================

router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const validacao = obterDados(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        const verificacao = await verificarProdutoELocal(
            dados.produto_ID,
            dados.local_ID
        );

        if (verificacao.erro) {
            return res.status(400).json({
                mensagem: verificacao.erro
            });
        }

        
        const [resultado] = await pool.query(
            `INSERT INTO Armazenamento
            (
                produto_ID,
                local_ID,
                quantidade,
                unidade,
                data_validade
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                dados.produto_ID,
                dados.local_ID,
                dados.quantidade,
                dados.unidade,
                dados.data_validade
            ]
        );

        return res.status(201).json({
            mensagem: 'Registo de armazenamento criado com sucesso.',
            armazenamento_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao registar armazenamento:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao registar armazenamento.'
        });
    }
});

// =====================================================
// ATUALIZAR REGISTO DE ARMAZENAMENTO
// =====================================================

router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const armazenamento_ID = validarID(req.params.id);

        if (!armazenamento_ID) {
            return res.status(400).json({
                mensagem: 'O ID do registo de armazenamento é inválido.'
            });
        }

        const validacao = obterDados(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        const verificacao = await verificarProdutoELocal(
            dados.produto_ID,
            dados.local_ID
        );

        if (verificacao.erro) {
            return res.status(400).json({
                mensagem: verificacao.erro
            });
        }

        const [resultado] = await pool.query(
            `UPDATE Armazenamento
             SET
                produto_ID = ?,
                local_ID = ?,
                quantidade = ?,
                unidade = ?,
                data_validade = ?
             WHERE armazenamento_ID = ?`,
            [
                dados.produto_ID,
                dados.local_ID,
                dados.quantidade,
                dados.unidade,
                dados.data_validade,
                armazenamento_ID
            ]
        );

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT armazenamento_ID
                 FROM Armazenamento
                 WHERE armazenamento_ID = ?`,
                [armazenamento_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Registo de armazenamento não encontrado.'
                });
            }
        }

        return res.json({
            mensagem: 'Registo de armazenamento atualizado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar armazenamento:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar armazenamento.'
        });
    }
});

// =====================================================
// ELIMINAR REGISTO DE ARMAZENAMENTO
// =====================================================

router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const armazenamento_ID = validarID(req.params.id);

        if (!armazenamento_ID) {
            return res.status(400).json({
                mensagem: 'O ID do registo de armazenamento é inválido.'
            });
        }

        const [resultado] = await pool.query(
            `DELETE FROM Armazenamento
             WHERE armazenamento_ID = ?`,
            [armazenamento_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registo de armazenamento não encontrado.'
            });
        }

        return res.json({
            mensagem: 'Registo de armazenamento eliminado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar armazenamento:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao eliminar armazenamento.'
        });
    }
});

// =====================================================
// EXPORTAÇÃO DAS ROTAS
// =====================================================

module.exports = router;

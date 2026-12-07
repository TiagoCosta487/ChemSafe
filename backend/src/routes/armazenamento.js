
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// Consultar todos os registos de armazenamento
router.get('/', async (req, res) => {
    try {
        const [armazenamentos] = await pool.query(
            `SELECT
                a.armazenamento_ID,
                p.nome_comum AS produto,
                p.CAS,
                l.nome AS local_armazenamento,
                a.quantidade,
                a.unidade,
                a.data_registo,
                a.data_validade
             FROM Armazenamento a
             JOIN ProdutoQuimico p
                ON a.produto_ID = p.produto_ID
             JOIN LocalArmazenamento l
                ON a.local_ID = l.local_ID
             ORDER BY l.nome, p.nome_comum`
        );

        res.json(armazenamentos);

    } catch (erro) {
        console.error('Erro ao consultar armazenamento:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar o inventário.'
        });
    }
});

// Consultar armazenamento de um produto específico
router.get('/produto/:id', async (req, res) => {
    try {
        const produtoID = req.params.id;

        const [armazenamentos] = await pool.query(
            `SELECT
                a.armazenamento_ID,
                p.nome_comum AS produto,
                p.CAS,
                l.nome AS local_armazenamento,
                a.quantidade,
                a.unidade,
                a.data_registo,
                a.data_validade
             FROM Armazenamento a
             JOIN ProdutoQuimico p
                ON a.produto_ID = p.produto_ID
             JOIN LocalArmazenamento l
                ON a.local_ID = l.local_ID
             WHERE p.produto_ID = ?
             ORDER BY l.nome`,
            [produtoID]
        );

        res.json(armazenamentos);

    } catch (erro) {
        console.error('Erro ao consultar armazenamento do produto:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar armazenamento do produto.'
        });
    }
});

// Registar um produto num local de armazenamento
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const {
            produto_ID,
            local_ID,
            quantidade,
            unidade,
            data_validade
        } = req.body;

        if (
            produto_ID == null ||
            local_ID == null ||
            quantidade == null ||
            !unidade ||
            !String(unidade).trim()
        ) {
            return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
            });
        }

        const produtoID = Number(produto_ID);
        const localID = Number(local_ID);
        const quantidadeNum = Number(quantidade);

        if (
            !Number.isInteger(produtoID) || produtoID <= 0 ||
            !Number.isInteger(localID) || localID <= 0
        ) {
            return res.status(400).json({
                mensagem: 'O produto e o local devem ter identificadores válidos.'
            });
        }

        if (!Number.isFinite(quantidadeNum) || quantidadeNum <= 0) {
            return res.status(400).json({
                mensagem: 'A quantidade deve ser superior a zero.'
            });
        }

        if (String(unidade).trim().length > 30) {
            return res.status(400).json({
                mensagem: 'A unidade não pode ultrapassar 30 caracteres.'
            });
        }

        const [produtos] = await pool.query(
            'SELECT produto_ID FROM ProdutoQuimico WHERE produto_ID = ?',
            [produtoID]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        const [locais] = await pool.query(
            'SELECT local_ID FROM LocalArmazenamento WHERE local_ID = ?',
            [localID]
        );

        if (locais.length === 0) {
            return res.status(404).json({
                mensagem: 'Local de armazenamento não encontrado.'
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO Armazenamento (
                produto_ID,
                local_ID,
                quantidade,
                unidade,
                data_validade
            ) VALUES (?, ?, ?, ?, ?)`,
            [
                produtoID,
                localID,
                quantidadeNum,
                String(unidade).trim(),
                data_validade || null
            ]
        );

        res.status(201).json({
            mensagem: 'Registo de armazenamento criado com sucesso.',
            armazenamento_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao registar armazenamento:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao registar armazenamento.'
        });
    }
});

// Atualizar um registo de armazenamento
router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const armazenamentoID = Number(req.params.id);

        if (!Number.isInteger(armazenamentoID) || armazenamentoID <= 0) {
            return res.status(400).json({
                mensagem: 'Identificador de armazenamento inválido.'
            });
        }

        const {
            produto_ID,
            local_ID,
            quantidade,
            unidade,
            data_validade
        } = req.body;

        if (
            produto_ID == null ||
            local_ID == null ||
            quantidade == null ||
            !unidade ||
            !String(unidade).trim()
        ) {
            return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
            });
        }

        const produtoID = Number(produto_ID);
        const localID = Number(local_ID);
        const quantidadeNum = Number(quantidade);

        if (
            !Number.isInteger(produtoID) || produtoID <= 0 ||
            !Number.isInteger(localID) || localID <= 0
        ) {
            return res.status(400).json({
                mensagem: 'O produto e o local devem ter identificadores válidos.'
            });
        }

        if (!Number.isFinite(quantidadeNum) || quantidadeNum <= 0) {
            return res.status(400).json({
                mensagem: 'A quantidade deve ser superior a zero.'
            });
        }

        if (String(unidade).trim().length > 30) {
            return res.status(400).json({
                mensagem: 'A unidade não pode ultrapassar 30 caracteres.'
            });
        }

        const [produtos] = await pool.query(
            'SELECT produto_ID FROM ProdutoQuimico WHERE produto_ID = ?',
            [produtoID]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        const [locais] = await pool.query(
            'SELECT local_ID FROM LocalArmazenamento WHERE local_ID = ?',
            [localID]
        );

        if (locais.length === 0) {
            return res.status(404).json({
                mensagem: 'Local de armazenamento não encontrado.'
            });
        }

        const [resultado] = await pool.query(
            `UPDATE Armazenamento
             SET produto_ID = ?,
                 local_ID = ?,
                 quantidade = ?,
                 unidade = ?,
                 data_validade = ?
             WHERE armazenamento_ID = ?`,
            [
                produtoID,
                localID,
                quantidadeNum,
                String(unidade).trim(),
                data_validade || null,
                armazenamentoID
            ]
        );

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                'SELECT armazenamento_ID FROM Armazenamento WHERE armazenamento_ID = ?',
                [armazenamentoID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Registo de armazenamento não encontrado.'
                });
            }
        }

        res.json({
            mensagem: 'Registo de armazenamento atualizado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar armazenamento:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao atualizar armazenamento.'
        });
    }
});

// Eliminar um registo de armazenamento
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const armazenamentoID = Number(req.params.id);

        if (!Number.isInteger(armazenamentoID) || armazenamentoID <= 0) {
            return res.status(400).json({
                mensagem: 'Identificador de armazenamento inválido.'
            });
        }

        const [resultado] = await pool.query(
            'DELETE FROM Armazenamento WHERE armazenamento_ID = ?',
            [armazenamentoID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registo de armazenamento não encontrado.'
            });
        }

        res.json({
            mensagem: 'Registo de armazenamento eliminado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar armazenamento:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao eliminar armazenamento.'
        });
    }
});

module.exports = router;


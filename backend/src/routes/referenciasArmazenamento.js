
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// Consultar referências técnicas de todos os locais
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

        res.json(referencias);
    } catch (erro) {
        console.error('Erro ao consultar referências:', erro);
        res.status(500).json({
            erro: 'Erro ao consultar referências de armazenamento.'
        });
    }
});

// Consultar referências de um local específico
router.get('/local/:id', async (req, res) => {
    try {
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
        `, [req.params.id]);

        res.json(referencias);
    } catch (erro) {
        console.error('Erro ao consultar referências do local:', erro);
        res.status(500).json({
            erro: 'Erro ao consultar referências do local.'
        });
    }
});

// Adicionar referência — apenas administrador
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const {
            local_ID,
            entidade,
            titulo,
            url,
            secao,
            recomendacao,
            data_consulta
        } = req.body;

        if (
            !local_ID ||
            !entidade ||
            !titulo ||
            !url ||
            !recomendacao ||
            !data_consulta
        ) {
            return res.status(400).json({
                erro: 'Preencha todos os campos obrigatórios.'
            });
        }

        const [resultado] = await pool.query(`
            INSERT INTO ReferenciaArmazenamento
            (local_ID, entidade, titulo, url, secao, recomendacao, data_consulta)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            local_ID,
            entidade,
            titulo,
            url,
            secao || null,
            recomendacao,
            data_consulta
        ]);

        res.status(201).json({
            mensagem: 'Referência adicionada com sucesso.',
            referencia_ID: resultado.insertId
        });
    } catch (erro) {
        console.error('Erro ao adicionar referência:', erro);
        res.status(500).json({
            erro: 'Erro ao adicionar referência.'
        });
    }
});

// Eliminar referência — apenas administrador
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const [resultado] = await pool.query(
            'DELETE FROM ReferenciaArmazenamento WHERE referencia_ID = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: 'Referência não encontrada.'
            });
        }

        res.json({
            mensagem: 'Referência eliminada com sucesso.'
        });
    } catch (erro) {
        console.error('Erro ao eliminar referência:', erro);
        res.status(500).json({
            erro: 'Erro ao eliminar referência.'
        });
    }
});

module.exports = router;

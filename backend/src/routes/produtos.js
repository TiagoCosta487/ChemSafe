
const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Consultar todos os produtos químicos
router.get('/', async (req, res) => {
    try {
        const [produtos] = await pool.query(
            'SELECT * FROM ProdutoQuimico ORDER BY nome_comum'
        );

        res.json(produtos);

    } catch (erro) {
        console.error('Erro ao consultar produtos:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar os produtos.'
        });
    }
});


// Pesquisar produtos por nome comum ou número CAS
router.get('/pesquisar', async (req, res) => {
    try {
        const termo = req.query.termo;

        if (typeof termo !== 'string' || !termo.trim()) {
            return res.status(400).json({
                mensagem: 'Deves indicar um nome ou número CAS para pesquisar.'
            });
        }

        const [produtos] = await pool.query(
            `SELECT *
             FROM ProdutoQuimico
             WHERE nome_comum LIKE ?
                OR CAS = ?
             ORDER BY nome_comum`,
            [`%${termo.trim()}%`, termo.trim()]
        );

        res.json(produtos);

    } catch (erro) {
        console.error('Erro ao pesquisar produtos:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao pesquisar produtos.'
        });
    }
});



// Consultar os perigos associados a um produto
router.get('/:id/perigos', async (req, res) => {
    try {
        const produtoID = req.params.id;

        const [perigos] = await pool.query(
            `SELECT
                p.nome_comum,
                pe.codigo_H,
                pp.classe_perigo,
                pp.categoria_perigo,
                pp.tipo_classificacao,
                pe.pictograma_GHS,
                pe.palavra_sinal,
                pp.fonte,
                pp.ATP,
                pp.data_inicio,
                pp.data_fim,
                pp.data_validacao,
                CASE
                    WHEN pp.fonte LIKE '%ficticios%'
                        THEN 'Dados demonstrativos'
                    WHEN pp.data_validacao IS NULL
                        THEN 'Por validar'
                    ELSE 'Validacao registada'
                END AS estado_informacao
             FROM ProdutoQuimico p
             JOIN ProdutoPerigo pp
                ON p.produto_ID = pp.produto_ID
             JOIN Perigo pe
                ON pp.perigo_ID = pe.perigo_ID
             WHERE p.produto_ID = ?
             ORDER BY pe.codigo_H, pp.tipo_classificacao`,
            [produtoID]
        );

        res.json(perigos);

    } catch (erro) {
        console.error('Erro ao consultar perigos:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar os perigos do produto.'
        });
    }
});
 

 // Consultar fichas de segurança de um produto
router.get('/:id/fichas', async (req, res) => {
    try {
        const produtoID = req.params.id;

        const [fichas] = await pool.query(
            `SELECT
                p.nome_comum,
                f.versao,
                f.data_emissao,
                f.data_revisao,
                f.idioma,
                f.fornecedor,
                f.documento,
                CASE
    WHEN f.fornecedor = 'Fornecedor de teste'
        THEN 'Dados demonstrativos'
    ELSE 'Por validar'
END AS estado_informacao
             FROM ProdutoQuimico p
             JOIN FichaSeguranca f
                ON p.produto_ID = f.produto_ID
             WHERE p.produto_ID = ?
             ORDER BY f.data_emissao DESC`,
            [produtoID]
        );

        res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar fichas:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar as fichas de segurança.'
        });
    }
});


module.exports = router;

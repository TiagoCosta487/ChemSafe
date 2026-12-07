
const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');
const PASTA_FDS = path.resolve(__dirname, '../../dados/fds');

// =====================================================
// CONSULTAR TODAS AS FICHAS DE SEGURANÇA
// =====================================================

router.get('/', async (req, res) => {
    try {
        const [fichas] = await pool.query(`
            SELECT
                f.ficha_ID,
                f.produto_ID,
                p.nome_comum AS produto,
                f.versao,
                f.data_emissao,
                f.data_revisao,
                f.idioma,
                f.fornecedor,
                f.documento
            FROM FichaSeguranca f
            INNER JOIN ProdutoQuimico p
                ON f.produto_ID = p.produto_ID
            ORDER BY p.nome_comum, f.data_emissao DESC
        `);

        res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar fichas:', erro);

        res.status(500).json({
            mensagem: 'Erro ao consultar fichas de segurança.'
        });
    }
});

// =====================================================
// CONSULTAR FICHAS DE UM PRODUTO
// =====================================================

router.get('/produto/:id', async (req, res) => {
    try {
        const produto_ID = Number(req.params.id);

        if (!Number.isInteger(produto_ID) || produto_ID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [fichas] = await pool.query(`
            SELECT *
            FROM FichaSeguranca
            WHERE produto_ID = ?
            ORDER BY data_emissao DESC
        `, [produto_ID]);

        res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar fichas do produto:', erro);

        res.status(500).json({
            mensagem: 'Erro ao consultar fichas do produto.'
        });
    }
});

// =====================================================
// REGISTAR NOVA FICHA DE SEGURANÇA
// =====================================================

router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const {
            produto_ID,
            versao,
            data_emissao,
            data_revisao,
            idioma,
            fornecedor,
            documento
        } = req.body;

        if (
            !produto_ID ||
            !versao ||
            !data_emissao ||
            !idioma ||
            !fornecedor ||
            !documento
        ) {
            return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
            });
        }

        const produtoID = Number(produto_ID);

        if (!Number.isInteger(produtoID) || produtoID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [produto] = await pool.query(
            'SELECT produto_ID FROM ProdutoQuimico WHERE produto_ID = ?',
            [produtoID]
        );

        if (produto.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto químico não encontrado.'
            });
        }

        const [resultado] = await pool.query(`
            INSERT INTO FichaSeguranca
            (
                produto_ID,
                versao,
                data_emissao,
                data_revisao,
                idioma,
                fornecedor,
                documento
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            produtoID,
            String(versao).trim(),
            data_emissao,
            data_revisao || null,
            String(idioma).trim(),
            String(fornecedor).trim(),
            String(documento).trim()
        ]);

        res.status(201).json({
            mensagem: 'Ficha de segurança registada com sucesso.',
            ficha_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao registar ficha:', erro);

        res.status(500).json({
            mensagem: 'Erro ao registar ficha de segurança.'
        });
    }
});

// =====================================================
// ATUALIZAR FICHA DE SEGURANÇA
// =====================================================

router.put('/:id', autorizarAdmin, async (req, res) => {
    try {
        const ficha_ID = Number(req.params.id);

        if (!Number.isInteger(ficha_ID) || ficha_ID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const {
            produto_ID,
            versao,
            data_emissao,
            data_revisao,
            idioma,
            fornecedor,
            documento
        } = req.body;

        if (
            !produto_ID ||
            !versao ||
            !data_emissao ||
            !idioma ||
            !fornecedor ||
            !documento
        ) {
            return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
            });
        }

        const produtoID = Number(produto_ID);

        if (!Number.isInteger(produtoID) || produtoID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [produto] = await pool.query(
            'SELECT produto_ID FROM ProdutoQuimico WHERE produto_ID = ?',
            [produtoID]
        );

        if (produto.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto químico não encontrado.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE FichaSeguranca
            SET
                produto_ID = ?,
                versao = ?,
                data_emissao = ?,
                data_revisao = ?,
                idioma = ?,
                fornecedor = ?,
                documento = ?
            WHERE ficha_ID = ?
        `, [
            produtoID,
            String(versao).trim(),
            data_emissao,
            data_revisao || null,
            String(idioma).trim(),
            String(fornecedor).trim(),
            String(documento).trim(),
            ficha_ID
        ]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        res.json({
            mensagem: 'Ficha de segurança atualizada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar ficha:', erro);

        res.status(500).json({
            mensagem: 'Erro ao atualizar ficha de segurança.'
        });
    }
});

// =====================================================
// ELIMINAR FICHA DE SEGURANÇA
// =====================================================

router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const ficha_ID = Number(req.params.id);

        if (!Number.isInteger(ficha_ID) || ficha_ID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const [resultado] = await pool.query(
            'DELETE FROM FichaSeguranca WHERE ficha_ID = ?',
            [ficha_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        res.json({
            mensagem: 'Ficha de segurança eliminada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar ficha:', erro);

        res.status(500).json({
            mensagem: 'Erro ao eliminar ficha de segurança.'
        });
    }
});



// =====================================================
// ABRIR PDF DE UMA FICHA DE SEGURANÇA
// =====================================================

router.get('/:id/pdf', async (req, res) => {
    try {
        const ficha_ID = Number(req.params.id);

        if (!Number.isInteger(ficha_ID) || ficha_ID <= 0) {
            return res.status(400).json({
                mensagem: 'ID de ficha inválido.'
            });
        }

        const [fichas] = await pool.query(
            'SELECT documento FROM FichaSeguranca WHERE ficha_ID = ?',
            [ficha_ID]
        );

        if (fichas.length === 0) {
            return res.status(404).json({
                mensagem: 'Ficha de segurança não encontrada.'
            });
        }

        const caminhoFicheiro = path.resolve(
            __dirname,
            '../..',
            fichas[0].documento
        );

        // Impedir acesso a ficheiros fora da pasta FDS
        if (!caminhoFicheiro.startsWith(PASTA_FDS + path.sep)) {
            return res.status(403).json({
                mensagem: 'Caminho do documento inválido.'
            });
        }

        if (!fs.existsSync(caminhoFicheiro)) {
            return res.status(404).json({
                mensagem: 'O ficheiro PDF não foi encontrado.'
            });
        }

        res.sendFile(caminhoFicheiro, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `inline; filename="${path.basename(caminhoFicheiro)}"`
            }
        });

    } catch (erro) {
        console.error('Erro ao abrir FDS:', erro);

        res.status(500).json({
            mensagem: 'Erro ao abrir ficha de segurança.'
        });
    }
});

module.exports = router;
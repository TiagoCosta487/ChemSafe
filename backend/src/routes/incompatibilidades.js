
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

// Consultar todas as incompatibilidades
router.get('/', async (req, res) => {
    try {
        const [incompatibilidades] = await pool.query(
            `SELECT
                i.incompatibilidade_ID,
                pa.nome_comum AS produto_A,
                pb.nome_comum AS produto_B,
                i.motivo,
                i.fonte,
                i.data_validacao
             FROM Incompatibilidade i
             JOIN ProdutoQuimico pa
                ON i.produto_A_ID = pa.produto_ID
             JOIN ProdutoQuimico pb
                ON i.produto_B_ID = pb.produto_ID
             ORDER BY pa.nome_comum, pb.nome_comum`
        );

        res.json(incompatibilidades);

    } catch (erro) {
        console.error('Erro ao consultar incompatibilidades:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao consultar incompatibilidades.'
        });
    }
});

// Registar uma incompatibilidade
router.post('/', autorizarAdmin, async (req, res) => {
    try {
        const {
            produto_A_ID,
            produto_B_ID,
            motivo,
            fonte,
            data_validacao
        } = req.body;


        // Validar campos obrigatórios
        if (
             !produto_A_ID ||
             !produto_B_ID ||
             typeof motivo !== 'string' ||
             !motivo.trim() ||
             typeof fonte !== 'string' ||
             !fonte.trim()
        ) {
             return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
              });
        }
        
        // Validar os IDs dos produtos
        if (
            !Number.isSafeInteger(Number(produto_A_ID)) ||
            Number(produto_A_ID) <= 0 ||
            !Number.isSafeInteger(Number(produto_B_ID)) ||
            Number(produto_B_ID) <= 0
        ) {
            return res.status(400).json({
                mensagem: 'Os IDs dos produtos devem ser números inteiros positivos.'
            });
        }
         


        // Impedir que um produto seja incompatível consigo próprio
        if (Number(produto_A_ID) === Number(produto_B_ID)) {
            return res.status(400).json({
                mensagem: 'Não podes associar um produto a si próprio.'
            });
        }

        // Confirmar que os dois produtos existem
        const [produtos] = await pool.query(
            `SELECT produto_ID
             FROM ProdutoQuimico
             WHERE produto_ID IN (?, ?)`,
            [produto_A_ID, produto_B_ID]
        );

        if (produtos.length !== 2) {
            return res.status(404).json({
                mensagem: 'Um ou ambos os produtos não foram encontrados.'
            });
        }


        // Verificar se a incompatibilidade já existe
        const [existentes] = await pool.query(
            `SELECT incompatibilidade_ID
             FROM Incompatibilidade
             WHERE (produto_A_ID = ? AND produto_B_ID = ?)
                OR (produto_A_ID = ? AND produto_B_ID = ?)`,
            [
                produto_A_ID,
                produto_B_ID,
                produto_B_ID,
                produto_A_ID
            ]
        );

        if (existentes.length > 0) {
            return res.status(409).json({
                mensagem: 'Esta incompatibilidade já está registada.'
            });
        }

        
        // Inserir incompatibilidade
        const [resultado] = await pool.query(
            `INSERT INTO Incompatibilidade (
                produto_A_ID,
                produto_B_ID,
                motivo,
                fonte,
                data_validacao
            ) VALUES (?, ?, ?, ?, ?)`,
            [
                produto_A_ID,
                produto_B_ID,
                motivo,
                fonte,
                data_validacao || null
            ]
        );

        res.status(201).json({
            mensagem: 'Incompatibilidade registada com sucesso.',
            incompatibilidade_ID: resultado.insertId
        });

    } catch (erro) {
        console.error('Erro ao registar incompatibilidade:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao registar incompatibilidade.'
        });
    }
});

// Eliminar uma incompatibilidade
router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await pool.query(
            `DELETE FROM Incompatibilidade
             WHERE incompatibilidade_ID = ?`,
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Incompatibilidade não encontrada.'
            });
        }

        res.json({
            mensagem: 'Incompatibilidade eliminada com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar incompatibilidade:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao eliminar incompatibilidade.'
        });
    }
});

module.exports = router;


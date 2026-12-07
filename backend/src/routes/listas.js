
const express = require('express');
const pool = require('../config/database');

const router = express.Router();

  router.use((req, res, next) => {
    console.log('LISTAS RECEBEU:', req.method, req.originalUrl);
    next();
});

// Consultar todas as listas do utilizador autenticado
router.get('/', async (req, res) => {
    try {
        const [listas] = await pool.query(
            `SELECT
                l.lista_ID,
                l.nome,
                l.descricao,
                l.cor,
                l.data_criacao,
                COUNT(lp.produto_ID) AS total_produtos
             FROM Lista l
             LEFT JOIN ListaProduto lp
                ON lp.lista_ID = l.lista_ID
             WHERE l.conta_ID = ?
             GROUP BY l.lista_ID
             ORDER BY l.data_criacao DESC`,
            [req.utilizador.conta_ID]
        );

        res.json(listas);

    } catch (erro) {
        console.error('Erro ao consultar listas:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao consultar listas.'
        });
    }
});

// Consultar uma lista e os respetivos produtos
router.get('/:id', async (req, res) => {
    try {
        const [listas] = await pool.query(
            `SELECT lista_ID, nome, descricao, cor, data_criacao
             FROM Lista
             WHERE lista_ID = ? AND conta_ID = ?`,
            [req.params.id, req.utilizador.conta_ID]
        );

        if (listas.length === 0) {
            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        const [produtos] = await pool.query(
            `SELECT
                p.produto_ID,
                p.nome_comum,
                p.nome_IUPAC,
                p.CAS,
                p.formula_quimica,
                p.massa_molar,
                p.massa_volumica,
                p.estado_fisico,
                lp.data_adicao
             FROM ListaProduto lp
             INNER JOIN ProdutoQuimico p
                ON p.produto_ID = lp.produto_ID
             WHERE lp.lista_ID = ?
             ORDER BY lp.data_adicao DESC`,
            [req.params.id]
        );

        res.json({
            ...listas[0],
            produtos
        });

    } catch (erro) {
        console.error('Erro ao consultar lista:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao consultar lista.'
        });
    }
});

// Criar uma lista
router.post('/', async (req, res) => {
    const { nome, descricao , cor} = req.body;

    if (!nome || !nome.trim()) {
        return res.status(400).json({
            mensagem: 'O nome da lista é obrigatório.'
        });
    }

    if (nome.trim().length > 150) {
        return res.status(400).json({
            mensagem: 'O nome não pode ultrapassar 150 caracteres.'
        });
    }

    try {
        const [resultado] = await pool.query(
            `INSERT INTO Lista (conta_ID, nome, descricao,cor)
             VALUES (?, ?, ?,?)`,
            [
                req.utilizador.conta_ID,
                nome.trim(),
                descricao || null,
                cor || '#2F855A'
            ]
        );

        res.status(201).json({
            mensagem: 'Lista criada com sucesso.',
            lista_ID: resultado.insertId
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Já existe uma lista com esse nome.'
            });
        }

        console.error('Erro ao criar lista:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao criar lista.'
        });
    }
});


// Editar uma lista
router.put('/:id', async (req, res) => {
    const { nome, descricao, cor } = req.body;

    if (!nome || !nome.trim()) {
        return res.status(400).json({
            mensagem: 'O nome da lista é obrigatório.'
        });
    }

    if (nome.trim().length > 150) {
        return res.status(400).json({
            mensagem: 'O nome não pode ultrapassar 150 caracteres.'
        });
    }

    if (cor && !/^#[0-9A-Fa-f]{6}$/.test(cor)) {
        return res.status(400).json({
            mensagem: 'A cor indicada não é válida.'
        });
    }

    try {
        const [resultado] = await pool.query(
            `UPDATE Lista
             SET nome = ?, descricao = ?, cor = ?
             WHERE lista_ID = ? AND conta_ID = ?`,
            [
                nome.trim(),
                descricao || null,
                cor || '#2F855A',
                req.params.id,
                req.utilizador.conta_ID
            ]
        );

        if (resultado.affectedRows === 0) {
            const [listas] = await pool.query(
                `SELECT lista_ID FROM Lista
                 WHERE lista_ID = ? AND conta_ID = ?`,
                [req.params.id, req.utilizador.conta_ID]
            );

            if (listas.length === 0) {
                return res.status(404).json({
                    mensagem: 'Lista não encontrada.'
                });
            }
        }

        res.json({
            mensagem: 'Lista atualizada com sucesso.'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Já existe uma lista com esse nome.'
            });
        }

        console.error('Erro ao editar lista:', erro.message);

        res.status(500).json({
            mensagem: 'Erro ao editar lista.'
        });
    }
});

// Adicionar produto a uma lista
router.post('/:id/produtos', async (req, res) => {
    const { produto_ID } = req.body;

    if (!produto_ID) {
        return res.status(400).json({
            mensagem: 'O identificador do produto é obrigatório.'
        });
    }

    try {
        const [listas] = await pool.query(
            'SELECT lista_ID FROM Lista WHERE lista_ID = ? AND conta_ID = ?',
            [req.params.id, req.utilizador.conta_ID]
        );

        if (listas.length === 0) {
            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        const [produtos] = await pool.query(
            'SELECT produto_ID FROM ProdutoQuimico WHERE produto_ID = ?',
            [produto_ID]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        await pool.query(
            `INSERT INTO ListaProduto (lista_ID, produto_ID)
             VALUES (?, ?)`,
            [req.params.id, produto_ID]
        );

        res.status(201).json({
            mensagem: 'Produto adicionado à lista.'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Este produto já pertence à lista.'
            });
        }

        console.error('Erro ao adicionar produto:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao adicionar produto à lista.'
        });
    }
});

// Remover produto de uma lista
router.delete('/:id/produtos/:produtoID', async (req, res) => {
    try {
        const [resultado] = await pool.query(
            `DELETE lp FROM ListaProduto lp
             INNER JOIN Lista l ON l.lista_ID = lp.lista_ID
             WHERE lp.lista_ID = ?
             AND lp.produto_ID = ?
             AND l.conta_ID = ?`,
            [
                req.params.id,
                req.params.produtoID,
                req.utilizador.conta_ID
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto ou lista não encontrado.'
            });
        }

        res.json({
            mensagem: 'Produto removido da lista.'
        });

    } catch (erro) {
        console.error('Erro ao remover produto:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao remover produto.'
        });
    }
});

// Apagar uma lista
router.delete('/:id', async (req, res) => {
    let conexao;

    try {
        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [listas] = await conexao.query(
            'SELECT lista_ID FROM Lista WHERE lista_ID = ? AND conta_ID = ?',
            [req.params.id, req.utilizador.conta_ID]
        );

        if (listas.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        await conexao.query(
            'DELETE FROM ListaProduto WHERE lista_ID = ?',
            [req.params.id]
        );

        await conexao.query(
            'DELETE FROM Lista WHERE lista_ID = ? AND conta_ID = ?',
            [req.params.id, req.utilizador.conta_ID]
        );

        await conexao.commit();

        res.json({
            mensagem: 'Lista eliminada com sucesso.'
        });

        } catch (erro) {
        if (conexao) {
            await conexao.rollback();
        }

        console.error('Erro ao apagar lista:', erro.message);
        res.status(500).json({
            mensagem: 'Erro ao apagar lista.'
        });

    } finally {
        conexao.release();
    }
});

module.exports = router;


const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

// Validar IDs recebidos através dos parâmetros ou do body.
function validarID(valor) {
    const id = Number(valor);

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

// Validar e normalizar os dados de uma lista.
function validarDadosLista(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return {
            erro: 'Os dados enviados são inválidos.'
        };
    }

    if (
        typeof body.nome !== 'string' ||
        !body.nome.trim()
    ) {
        return {
            erro: 'O nome da lista é obrigatório.'
        };
    }

    const nome = body.nome.trim();

    if (nome.length > 150) {
        return {
            erro: 'O nome da lista não pode ultrapassar 150 caracteres.'
        };
    }

    // A descrição é opcional, mas, quando indicada,
    // tem de ser texto.
    if (
        body.descricao !== undefined &&
        body.descricao !== null &&
        typeof body.descricao !== 'string'
    ) {
        return {
            erro: 'A descrição da lista deve ser texto.'
        };
    }

    const descricao = body.descricao
        ? body.descricao.trim() || null
        : null;

    // A cor deve ser um código hexadecimal de seis dígitos.
    const cor = body.cor || '#2F855A';

    if (
        typeof cor !== 'string' ||
        !/^#[0-9A-Fa-f]{6}$/.test(cor)
    ) {
        return {
            erro: 'A cor indicada não é válida.'
        };
    }

    return {
        dados: {
            nome,
            descricao,
            cor
        }
    };
}

// =====================================================
// CONSULTAR TODAS AS LISTAS DO UTILIZADOR
// =====================================================

router.get('/', async (req, res) => {
    try {
        const conta_ID = req.utilizador.conta_ID;

        // A condição conta_ID garante que cada utilizador
        // apenas consulta as listas da sua própria conta.
        const [listas] = await pool.query(`
            SELECT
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
            ORDER BY l.data_criacao DESC
        `, [conta_ID]);

        return res.json(listas);

    } catch (erro) {
        console.error('Erro ao consultar listas:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar listas.'
        });
    }
});

// =====================================================
// CONSULTAR UMA LISTA E OS SEUS PRODUTOS
// =====================================================

router.get('/:id', async (req, res) => {
    try {
        const lista_ID = validarID(req.params.id);

        if (!lista_ID) {
            return res.status(400).json({
                mensagem: 'ID de lista inválido.'
            });
        }

        const conta_ID = req.utilizador.conta_ID;

        // Confirmar primeiro que a lista pertence ao utilizador.
        const [listas] = await pool.query(`
            SELECT
                lista_ID,
                nome,
                descricao,
                cor,
                data_criacao
            FROM Lista
            WHERE lista_ID = ?
              AND conta_ID = ?
        `, [
            lista_ID,
            conta_ID
        ]);

        if (listas.length === 0) {
            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        const [produtos] = await pool.query(`
            SELECT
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
            ORDER BY lp.data_adicao DESC
        `, [lista_ID]);

        return res.json({
            ...listas[0],
            produtos
        });

    } catch (erro) {
        console.error('Erro ao consultar lista:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar lista.'
        });
    }
});

// =====================================================
// CRIAR LISTA
// =====================================================

router.post('/', async (req, res) => {
    try {
        const validacao = validarDadosLista(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const { nome, descricao, cor } = validacao.dados;

        const [resultado] = await pool.query(`
            INSERT INTO Lista
                (conta_ID, nome, descricao, cor)
            VALUES (?, ?, ?, ?)
        `, [
            req.utilizador.conta_ID,
            nome,
            descricao,
            cor
        ]);

        return res.status(201).json({
            mensagem: 'Lista criada com sucesso.',
            lista_ID: resultado.insertId
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Já existe uma lista com esse nome.'
            });
        }

        console.error('Erro ao criar lista:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao criar lista.'
        });
    }
});

// =====================================================
// EDITAR LISTA
// =====================================================

router.put('/:id', async (req, res) => {
    try {
        const lista_ID = validarID(req.params.id);

        if (!lista_ID) {
            return res.status(400).json({
                mensagem: 'ID de lista inválido.'
            });
        }

        const validacao = validarDadosLista(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const { nome, descricao, cor } = validacao.dados;

        const [resultado] = await pool.query(`
            UPDATE Lista
            SET
                nome = ?,
                descricao = ?,
                cor = ?
            WHERE lista_ID = ?
              AND conta_ID = ?
        `, [
            nome,
            descricao,
            cor,
            lista_ID,
            req.utilizador.conta_ID
        ]);

        // Um UPDATE pode não alterar linhas quando os valores
        // enviados são iguais aos que já estavam guardados.
        if (resultado.affectedRows === 0) {
            const [listas] = await pool.query(`
                SELECT lista_ID
                FROM Lista
                WHERE lista_ID = ?
                  AND conta_ID = ?
            `, [
                lista_ID,
                req.utilizador.conta_ID
            ]);

            if (listas.length === 0) {
                return res.status(404).json({
                    mensagem: 'Lista não encontrada.'
                });
            }
        }

        return res.json({
            mensagem: 'Lista atualizada com sucesso.'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Já existe uma lista com esse nome.'
            });
        }

        console.error('Erro ao editar lista:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao editar lista.'
        });
    }
});

// =====================================================
// ADICIONAR PRODUTO A UMA LISTA
// =====================================================

router.post('/:id/produtos', async (req, res) => {
    try {
        const lista_ID = validarID(req.params.id);
        const produto_ID = validarID(req.body?.produto_ID);

        if (!lista_ID) {
            return res.status(400).json({
                mensagem: 'ID de lista inválido.'
            });
        }

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'O identificador do produto é inválido.'
            });
        }

        // Confirmar que a lista pertence ao utilizador.
        const [listas] = await pool.query(`
            SELECT lista_ID
            FROM Lista
            WHERE lista_ID = ?
              AND conta_ID = ?
        `, [
            lista_ID,
            req.utilizador.conta_ID
        ]);

        if (listas.length === 0) {
            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        // Confirmar que o produto existe no catálogo.
        const [produtos] = await pool.query(`
            SELECT produto_ID
            FROM ProdutoQuimico
            WHERE produto_ID = ?
        `, [produto_ID]);

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        await pool.query(`
            INSERT INTO ListaProduto
                (lista_ID, produto_ID)
            VALUES (?, ?)
        `, [
            lista_ID,
            produto_ID
        ]);

        return res.status(201).json({
            mensagem: 'Produto adicionado à lista.'
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Este produto já pertence à lista.'
            });
        }

        console.error('Erro ao adicionar produto:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao adicionar produto à lista.'
        });
    }
});

// =====================================================
// REMOVER PRODUTO DE UMA LISTA
// =====================================================

router.delete('/:id/produtos/:produtoID', async (req, res) => {
    try {
        const lista_ID = validarID(req.params.id);
        const produto_ID = validarID(req.params.produtoID);

        if (!lista_ID || !produto_ID) {
            return res.status(400).json({
                mensagem: 'ID de lista ou de produto inválido.'
            });
        }

        // A eliminação é feita através de uma junção com Lista.
        // Assim, não é possível remover produtos de listas
        // pertencentes a outras contas.
        const [resultado] = await pool.query(`
            DELETE lp
            FROM ListaProduto lp
            INNER JOIN Lista l
                ON l.lista_ID = lp.lista_ID
            WHERE lp.lista_ID = ?
              AND lp.produto_ID = ?
              AND l.conta_ID = ?
        `, [
            lista_ID,
            produto_ID,
            req.utilizador.conta_ID
        ]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto ou lista não encontrado.'
            });
        }

        return res.json({
            mensagem: 'Produto removido da lista.'
        });

    } catch (erro) {
        console.error('Erro ao remover produto:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao remover produto da lista.'
        });
    }
});

// =====================================================
// ELIMINAR LISTA
// =====================================================

router.delete('/:id', async (req, res) => {
    let conexao;
    let transacaoIniciada = false;

    try {
        const lista_ID = validarID(req.params.id);

        if (!lista_ID) {
            return res.status(400).json({
                mensagem: 'ID de lista inválido.'
            });
        }

        conexao = await pool.getConnection();

        await conexao.beginTransaction();
        transacaoIniciada = true;

        // Confirmar a propriedade da lista antes de eliminar
        // qualquer registo associado.
        const [listas] = await conexao.query(`
            SELECT lista_ID
            FROM Lista
            WHERE lista_ID = ?
              AND conta_ID = ?
            FOR UPDATE
        `, [
            lista_ID,
            req.utilizador.conta_ID
        ]);

        if (listas.length === 0) {
            await conexao.rollback();
            transacaoIniciada = false;

            return res.status(404).json({
                mensagem: 'Lista não encontrada.'
            });
        }

        // Remover primeiro os produtos associados.
        await conexao.query(
            'DELETE FROM ListaProduto WHERE lista_ID = ?',
            [lista_ID]
        );

        // Remover a lista depois de eliminar as associações.
        await conexao.query(`
            DELETE FROM Lista
            WHERE lista_ID = ?
              AND conta_ID = ?
        `, [
            lista_ID,
            req.utilizador.conta_ID
        ]);

        await conexao.commit();
        transacaoIniciada = false;

        return res.json({
            mensagem: 'Lista eliminada com sucesso.'
        });

    } catch (erro) {
        // Reverter apenas quando a transação foi iniciada
        // e ainda não foi concluída.
        if (conexao && transacaoIniciada) {
            await conexao.rollback();
            transacaoIniciada = false;
        }

        console.error('Erro ao apagar lista:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao apagar lista.'
        });

    } finally {
        // Libertar a ligação mesmo quando ocorre um erro.
        if (conexao) {
            conexao.release();
        }
    }
});

module.exports = router;
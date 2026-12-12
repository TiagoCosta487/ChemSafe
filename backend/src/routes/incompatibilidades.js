
const express = require('express');
const router = express.Router();

const pool = require('../config/database');
const autorizarAdmin = require('../middleware/autorizarAdmin');

const CLASSIFICACOES_VALIDAS = [
    'incompatible',
    'caution',
    'compatible',
    'unknown'
];

const AMBITOS_VALIDOS = [
    'substancia_pura',
    'solucao',
    'mistura',
    'nao_determinado'
];

const ESTADOS_VALIDOS = [
    'por_verificar',
    'validada',
    'rejeitada'
];

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

function validarID(valor) {
    const id = Number(valor);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function obterDados(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { erro: 'Dados da incompatibilidade inválidos.' };
    }

    const produto_A_ID = validarID(body.produto_A_ID);
    const produto_B_ID = validarID(body.produto_B_ID);

    const classificacao = typeof body.classificacao === 'string'
        ? body.classificacao.trim()
        : '';

    const ambito_produto_A = body.ambito_produto_A || 'nao_determinado';
    const ambito_produto_B = body.ambito_produto_B || 'nao_determinado';

    const fonte = typeof body.fonte === 'string'
        ? body.fonte.trim()
        : 'Registo manual';

    const motivo = body.motivo == null
        ? ''
        : String(body.motivo).trim();

    if (!produto_A_ID || !produto_B_ID) {
        return { erro: 'Os dois produtos têm de ser identificados.' };
    }

    if (produto_A_ID === produto_B_ID) {
        return { erro: 'Um produto não pode ser incompatível consigo próprio.' };
    }

    if (!CLASSIFICACOES_VALIDAS.includes(classificacao)) {
        return { erro: 'Classificação de compatibilidade inválida.' };
    }

    if (
        !AMBITOS_VALIDOS.includes(ambito_produto_A) ||
        !AMBITOS_VALIDOS.includes(ambito_produto_B)
    ) {
        return { erro: 'Âmbito de aplicação inválido.' };
    }

    if (!fonte || fonte.length > 500) {
        return { erro: 'A fonte é obrigatória e não pode exceder 500 caracteres.' };
    }

    if (motivo.length > 5000) {
        return { erro: 'O motivo não pode exceder 5000 caracteres.' };
    }

    return {
        dados: {
            produto_A_ID,
            produto_B_ID,
            classificacao,
            ambito_produto_A,
            ambito_produto_B,
            fonte,
            motivo
        }
    };
}

async function verificarProdutos(conn, idA, idB) {
    const [produtos] = await conn.query(
        `SELECT produto_ID
         FROM ProdutoQuimico
         WHERE produto_ID IN (?, ?)`,
        [idA, idB]
    );

    return produtos.length === 2;
}

function ordenarPar(idA, idB) {
    return idA < idB ? [idA, idB] : [idB, idA];
}

// =====================================================
// CONSULTAR TODAS AS INCOMPATIBILIDADES
// =====================================================

router.get('/', async (req, res) => {
    try {
        const [registos] = await pool.query(`
            SELECT
                i.incompatibilidade_ID,
                i.produto_A_ID,
                pA.nome_comum AS produto_A,
                pA.CAS AS CAS_A,
                i.produto_B_ID,
                pB.nome_comum AS produto_B,
                pB.CAS AS CAS_B,
                i.classificacao_fonte AS classificacao,
                i.ambito_produto_A,
                i.ambito_produto_B,
                i.fonte,
                i.motivo,
                NULL AS codigo_perigo,
                i.estado_validacao,
                NULL AS data_consulta,
                i.data_validacao
            FROM Incompatibilidade i
            INNER JOIN ProdutoQuimico pA
                ON i.produto_A_ID = pA.produto_ID
            INNER JOIN ProdutoQuimico pB
                ON i.produto_B_ID = pB.produto_ID
            ORDER BY
                CASE i.classificacao_fonte
                    WHEN 'incompatible' THEN 1
                    WHEN 'caution' THEN 2
                    WHEN 'unknown' THEN 3
                    WHEN 'compatible' THEN 4
                    ELSE 5
                END,
                pA.nome_comum,
                pB.nome_comum
        `);

        return res.json(registos);

    } catch (erro) {
        console.error('Erro ao consultar incompatibilidades:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar incompatibilidades.'
        });
    }
});

// =====================================================
// CONSULTAR INCOMPATIBILIDADES DE UM PRODUTO
// =====================================================

router.get('/produto/:id', async (req, res) => {
    try {
        const produto_ID = validarID(req.params.id);

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [produtos] = await pool.query(
            `SELECT produto_ID
             FROM ProdutoQuimico
             WHERE produto_ID = ?`,
            [produto_ID]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto químico não encontrado.'
            });
        }

        const [registos] = await pool.query(`
            SELECT
                i.incompatibilidade_ID,
                i.produto_A_ID,
                pA.nome_comum AS produto_A,
                i.produto_B_ID,
                pB.nome_comum AS produto_B,
                i.classificacao_fonte AS classificacao,
                i.ambito_produto_A,
                i.ambito_produto_B,
                i.fonte,
                i.motivo,
                NULL AS codigo_perigo,
                i.estado_validacao,
                NULL AS data_consulta,
                i.data_validacao
            FROM Incompatibilidade i
            INNER JOIN ProdutoQuimico pA
                ON i.produto_A_ID = pA.produto_ID
            INNER JOIN ProdutoQuimico pB
                ON i.produto_B_ID = pB.produto_ID
            WHERE i.produto_A_ID = ?
               OR i.produto_B_ID = ?
            ORDER BY pA.nome_comum, pB.nome_comum
        `, [produto_ID, produto_ID]);

        return res.json(registos);

    } catch (erro) {
        console.error('Erro ao consultar incompatibilidades do produto:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar incompatibilidades do produto.'
        });
    }
});

// =====================================================
// REGISTAR INCOMPATIBILIDADE MANUALMENTE
// =====================================================

router.post('/', autorizarAdmin, async (req, res) => {
    const conn = await pool.getConnection();
    let transacaoIniciada = false;

    try {
        const validacao = obterDados(req.body);

        if (validacao.erro) {
            return res.status(400).json({
                mensagem: validacao.erro
            });
        }

        const dados = validacao.dados;

        const [idA, idB] = ordenarPar(
            dados.produto_A_ID,
            dados.produto_B_ID
        );

        const ambitoA = dados.produto_A_ID === idA
            ? dados.ambito_produto_A
            : dados.ambito_produto_B;

        const ambitoB = dados.produto_A_ID === idA
            ? dados.ambito_produto_B
            : dados.ambito_produto_A;

        await conn.beginTransaction();
        transacaoIniciada = true;

        const produtosExistem = await verificarProdutos(conn, idA, idB);

        if (!produtosExistem) {
            await conn.rollback();
            transacaoIniciada = false;

            return res.status(404).json({
                mensagem: 'Um ou ambos os produtos não existem.'
            });
        }

        const [duplicados] = await conn.query(`
            SELECT incompatibilidade_ID
            FROM Incompatibilidade
            WHERE produto_A_ID = ?
              AND produto_B_ID = ?
              AND fonte = ?
            LIMIT 1
            FOR UPDATE
        `, [idA, idB, dados.fonte]);

        if (duplicados.length > 0) {
            await conn.rollback();
            transacaoIniciada = false;

            return res.status(409).json({
                mensagem: 'Já existe um registo deste par de produtos para esta fonte.'
            });
        }

        const [resultado] = await conn.query(`
            INSERT INTO Incompatibilidade
            (
                produto_A_ID,
                produto_B_ID,
                classificacao_fonte,
                ambito_produto_A,
                ambito_produto_B,
                fonte,
                motivo,
                estado_validacao,
                data_validacao
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, 'por_verificar', NULL)
        `, [
            idA,
            idB,
            dados.classificacao,
            ambitoA,
            ambitoB,
            dados.fonte,
            dados.motivo
        ]);

        await conn.commit();
        transacaoIniciada = false;

        return res.status(201).json({
            mensagem: 'Registo criado e colocado em estado de verificação.',
            incompatibilidade_ID: resultado.insertId,
            estado_validacao: 'por_verificar'
        });

    } catch (erro) {
        if (transacaoIniciada) {
            await conn.rollback();
        }

        console.error('Erro ao criar incompatibilidade:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao criar incompatibilidade.'
        });

    } finally {
        conn.release();
    }
});

// =====================================================
// ATUALIZAR ESTADO DE VALIDAÇÃO
// =====================================================

router.patch('/:id/validacao', autorizarAdmin, async (req, res) => {
    try {
        const incompatibilidade_ID = validarID(req.params.id);

        if (!incompatibilidade_ID) {
            return res.status(400).json({
                mensagem: 'ID de incompatibilidade inválido.'
            });
        }

        const estado = req.body?.estado_validacao;

        if (!ESTADOS_VALIDOS.includes(estado)) {
            return res.status(400).json({
                mensagem: 'Estado de validação inválido.'
            });
        }

        const [resultado] = await pool.query(`
            UPDATE Incompatibilidade
            SET
                estado_validacao = ?,
                data_validacao = ?
            WHERE incompatibilidade_ID = ?
        `, [
            estado,
            estado === 'por_verificar' ? null : new Date(),
            incompatibilidade_ID
        ]);

        if (resultado.affectedRows === 0) {
            const [existentes] = await pool.query(
                `SELECT incompatibilidade_ID
                 FROM Incompatibilidade
                 WHERE incompatibilidade_ID = ?`,
                [incompatibilidade_ID]
            );

            if (existentes.length === 0) {
                return res.status(404).json({
                    mensagem: 'Incompatibilidade não encontrada.'
                });
            }
        }

        return res.json({
            mensagem: 'Estado de validação atualizado.',
            estado_validacao: estado
        });

    } catch (erro) {
        console.error('Erro ao validar incompatibilidade:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar validação.'
        });
    }
});

// =====================================================
// ELIMINAR INCOMPATIBILIDADE
// =====================================================

router.delete('/:id', autorizarAdmin, async (req, res) => {
    try {
        const incompatibilidade_ID = validarID(req.params.id);

        if (!incompatibilidade_ID) {
            return res.status(400).json({
                mensagem: 'ID de incompatibilidade inválido.'
            });
        }

        const [resultado] = await pool.query(
            `DELETE FROM Incompatibilidade
             WHERE incompatibilidade_ID = ?`,
            [incompatibilidade_ID]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Incompatibilidade não encontrada.'
            });
        }

        return res.json({
            mensagem: 'Registo de incompatibilidade eliminado.'
        });

    } catch (erro) {
        console.error('Erro ao eliminar incompatibilidade:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao eliminar incompatibilidade.'
        });
    }
});

module.exports = router;


const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

// Validar os identificadores recebidos nos parâmetros.
function validarID(valor) {
    const id = Number(valor);

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

// =====================================================
// CONSULTAR TODOS OS PRODUTOS
// =====================================================

router.get('/', async (req, res) => {
    try {
        // Indicar explicitamente as colunas devolvidas.
        // Evita expor acidentalmente novos campos internos
        // caso a tabela ProdutoQuimico venha a ser ampliada.
        const [produtos] = await pool.query(`
            SELECT
                produto_ID,
                nome_comum,
                nome_IUPAC,
                CAS,
                pubchem_ID,
                formula_quimica,
                massa_molar,
                massa_volumica,
                estado_fisico,
                ativo
            FROM ProdutoQuimico
            ORDER BY nome_comum
        `);

        return res.json(produtos);

    } catch (erro) {
        console.error('Erro ao consultar produtos:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar os produtos.'
        });
    }
});

// =====================================================
// PESQUISAR PRODUTOS
// =====================================================

// A pesquisa está deliberadamente limitada ao nome comum
// e ao número CAS, conforme a funcionalidade definida
// para o ChemSafe.
router.get('/pesquisar', async (req, res) => {
    try {
        const termo = req.query.termo;

        if (
            typeof termo !== 'string' ||
            !termo.trim()
        ) {
            return res.status(400).json({
                mensagem: 'Deves indicar um nome ou número CAS para pesquisar.'
            });
        }

        const pesquisa = termo.trim();

        const [produtos] = await pool.query(`
            SELECT
                produto_ID,
                nome_comum,
                nome_IUPAC,
                CAS,
                pubchem_ID,
                formula_quimica,
                massa_molar,
                massa_volumica,
                estado_fisico,
                ativo
            FROM ProdutoQuimico
            WHERE nome_comum LIKE ?
               OR CAS = ?
            ORDER BY nome_comum
        `, [
            `%${pesquisa}%`,
            pesquisa
        ]);

        return res.json(produtos);

    } catch (erro) {
        console.error('Erro ao pesquisar produtos:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao pesquisar produtos.'
        });
    }
});

// =====================================================
// CONSULTAR PERIGOS DE UM PRODUTO
// =====================================================

router.get('/:id/perigos', async (req, res) => {
    try {
        const produto_ID = validarID(req.params.id);

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        const [perigos] = await pool.query(`
            SELECT
                p.produto_ID,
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
                    WHEN LOWER(pp.fonte) LIKE '%ficticios%'
                        THEN 'Dados demonstrativos'

                    WHEN pp.data_validacao IS NULL
                        THEN 'Por validar'

                    ELSE 'Validação registada'
                END AS estado_informacao

            FROM ProdutoQuimico p

            INNER JOIN ProdutoPerigo pp
                ON p.produto_ID = pp.produto_ID

            INNER JOIN Perigo pe
                ON pp.perigo_ID = pe.perigo_ID

            WHERE p.produto_ID = ?

            ORDER BY
                pe.codigo_H,
                pp.tipo_classificacao
        `, [produto_ID]);

        return res.json(perigos);

    } catch (erro) {
        console.error('Erro ao consultar perigos:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar os perigos do produto.'
        });
    }
});

// =====================================================
// CONSULTAR FICHAS DE SEGURANÇA DE UM PRODUTO
// =====================================================

router.get('/:id/fichas', async (req, res) => {
    try {
        const produto_ID = validarID(req.params.id);

        if (!produto_ID) {
            return res.status(400).json({
                mensagem: 'ID de produto inválido.'
            });
        }

        // O estado é obtido diretamente da coluna
        // estado_validacao da tabela FichaSeguranca.
        // Não devemos deduzir a validação pelo fornecedor.
        const [fichas] = await pool.query(`
            SELECT
                p.produto_ID,
                p.nome_comum,
                f.ficha_ID,
                f.versao,
                f.data_emissao,
                f.data_revisao,
                f.idioma,
                f.fornecedor,
                f.documento,
                f.ambito_aplicacao,
                f.concentracao,
                f.unidade_concentracao,
                f.pureza,
                f.forma_apresentacao,
                f.estado_validacao,
                f.validada_por,
                f.data_validacao,
                f.observacoes_validacao,
                f.url_fonte,
                f.data_consulta,
                f.observacoes_aplicabilidade

            FROM ProdutoQuimico p

            INNER JOIN FichaSeguranca f
                ON p.produto_ID = f.produto_ID

            WHERE p.produto_ID = ?

            ORDER BY f.data_emissao DESC
        `, [produto_ID]);

        return res.json(fichas);

    } catch (erro) {
        console.error('Erro ao consultar fichas:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar as fichas de segurança.'
        });
    }
});

module.exports = router;


const express = require('express');
const router = express.Router();

// Portal oficial da Agência Europeia dos Produtos Químicos.
const URL_ECHA = 'https://echa.europa.eu/search-for-chemicals';

// =====================================================
// VALIDAR TERMO DE PESQUISA
// =====================================================

function validarTermo(valor) {
    if (typeof valor !== 'string') return null;

    const termo = valor.trim();

    if (!termo || termo.length > 200) {
        return null;
    }

    return termo;
}

// =====================================================
// TESTE DA ROTA ECHA
// =====================================================

router.get('/teste', (req, res) => {
    return res.json({
        mensagem: 'Módulo ECHA disponível.',
        fonte: 'European Chemicals Agency',
        portal: URL_ECHA
    });
});

// =====================================================
// PREPARAR PESQUISA NO PORTAL ECHA
// =====================================================

// Não se simula uma resposta de dados químicos.
// O utilizador recebe o endereço oficial da pesquisa,
// podendo consultar a informação diretamente na ECHA.
router.get('/pesquisar', async (req, res) => {
    try {
        const termo = validarTermo(req.query.termo);

        if (!termo) {
            return res.status(400).json({
                mensagem: 'Indica um nome de substância ou número CAS válido.'
            });
        }

        const url = `${URL_ECHA}?query=${encodeURIComponent(termo)}`;

        return res.json({
            fonte: 'ECHA',
            termo,
            url,
            mensagem: 'Pesquisa preparada no portal oficial da ECHA.',
            aviso: 'Confirma a identidade da substância, o tipo de registo e a data da informação. Os dados da ECHA não são importados automaticamente para o ChemSafe.'
        });

    } catch (erro) {
        console.error('Erro ao preparar pesquisa ECHA:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível preparar a pesquisa ECHA.'
        });
    }
});

module.exports = router;


const express = require('express');
const router = express.Router();
const deepl = require('deepl-node');
const autenticar = require('../middleware/auth');

// Criar cliente DeepL apenas quando existir uma chave configurada
function obterCliente() {
    const chave = process.env.DEEPL_AUTH_KEY;

    if (!chave) {
        return null;
    }

    return new deepl.DeepLClient(chave);
}

// Idiomas permitidos no ChemSafe
const idiomasPermitidos = ['PT-PT', 'EN-GB', 'ES', 'FR', 'DE'];

// Traduzir texto
router.post('/traduzir', autenticar, async (req, res) => {
    try {
        const { texto, idioma_destino } = req.body;

        if (!texto || typeof texto !== 'string' || !texto.trim()) {
            return res.status(400).json({
                mensagem: 'Indica o texto que pretendes traduzir.'
            });
        }

        if (texto.length > 5000) {
            return res.status(400).json({
                mensagem: 'O texto não pode ultrapassar 5000 caracteres.'
            });
        }

        if (
            typeof idioma_destino !== 'string' ||
            !idiomasPermitidos.includes(idioma_destino.toUpperCase())
        ) {
            return res.status(400).json({
                mensagem: 'Idioma de destino não permitido.'
            });
        }

        const cliente = obterCliente();

        if (!cliente) {
            return res.status(503).json({
                mensagem: 'A API DeepL ainda não está configurada.'
            });
        }

        const resultado = await cliente.translateText(
            texto.trim(),
            null,
            idioma_destino.toUpperCase()
        );

        res.json({
            texto_original: texto,
            texto_traduzido: resultado.text,
            idioma_origem: resultado.detectedSourceLang,
            idioma_destino: idioma_destino.toUpperCase()
        });

    } catch (erro) {
        console.error('Erro na tradução DeepL:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível traduzir o texto.'
        });
    }
});

module.exports = router;

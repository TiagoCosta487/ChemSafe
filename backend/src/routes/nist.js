
const express = require('express');
const router = express.Router();

const URL_NIST = 'https://webbook.nist.gov/cgi/cbook.cgi';

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

function validarTermo(valor) {
    if (typeof valor !== 'string') return null;

    const termo = valor.trim();

    if (!termo || termo.length > 200) return null;

    return termo;
}

function limparHTML(html) {
    return html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

// =====================================================
// TESTE DE LIGAÇÃO AO NIST
// =====================================================

router.get('/teste', async (req, res) => {
    try {
        const resposta = await fetch(
            `${URL_NIST}?Name=water&Units=SI`,
            {
                headers: {
                    'User-Agent': 'ChemSafe/1.0',
                    Accept: 'text/html'
                },
                signal: AbortSignal.timeout(15000)
            }
        );

        if (!resposta.ok) {
            return res.status(502).json({
                mensagem: 'O NIST não respondeu corretamente.',
                estado_http: resposta.status
            });
        }

        return res.json({
            mensagem: 'Ligação ao NIST Chemistry WebBook estabelecida.',
            estado: 'ativo'
        });

    } catch (erro) {
        console.error('Erro no teste NIST:', erro);

        return res.status(502).json({
            mensagem: 'Não foi possível contactar o NIST.',
            detalhe: erro.message
        });
    }
});

// =====================================================
// PESQUISAR NO NIST CHEMISTRY WEBBOOK
// =====================================================

// A pesquisa externa é apenas informativa.
// Não cria nem atualiza produtos no ChemSafe.
router.get('/pesquisar', async (req, res) => {
    try {
        const termo = validarTermo(req.query.termo);

        if (!termo) {
            return res.status(400).json({
                mensagem: 'Indica um termo de pesquisa válido.'
            });
        }

        const parametros = new URLSearchParams({
            Name: termo,
            Units: 'SI'
        });

        const url = `${URL_NIST}?${parametros.toString()}`;

        const resposta = await fetch(url, {
            headers: {
                'User-Agent': 'ChemSafe/1.0',
                Accept: 'text/html'
            },
            signal: AbortSignal.timeout(15000)
        });

        if (!resposta.ok) {
            return res.status(502).json({
                mensagem: 'O NIST não conseguiu processar a pesquisa.',
                estado_http: resposta.status
            });
        }

        const html = await resposta.text();
        const textoResultado = limparHTML(html);

        if (!textoResultado) {
            return res.status(404).json({
                mensagem: 'Não foram encontrados resultados no NIST.'
            });
        }

        return res.json({
            fonte: 'NIST Chemistry WebBook',
            termo,
            url,
            resultado: textoResultado,
            aviso: 'Resultado externo para consulta. Confirma a identidade do composto e a aplicabilidade dos dados antes de os registares no ChemSafe.'
        });

    } catch (erro) {
        console.error('Erro na pesquisa NIST:', erro);

        return res.status(502).json({
            mensagem: 'Não foi possível concluir a pesquisa no NIST.',
            detalhe: erro.message
        });
    }
});

module.exports = router;


const express = require('express');
const router = express.Router();

const fs = require('fs');
const path = require('path');

// =====================================================
// CONFIGURAÇÃO DA FONTE CAMEO
// =====================================================

// O ficheiro CSV é mantido na pasta de dados do backend.
const CAMINHO_CSV = path.resolve(
    __dirname,
    '../../dados/cameo/Cameo_reactivity.csv'
);

// =====================================================
// CONSULTAR ESTADO DA FONTE
// =====================================================

router.get('/', (req, res) => {
    try {
        const existe = fs.existsSync(CAMINHO_CSV);

        return res.json({
            fonte: 'CAMEO Chemicals',
            ficheiro: 'Cameo_reactivity.csv',
            disponivel: existe,
            importacao: 'A importação é gerida pelo módulo de incompatibilidades.',
            mensagem: existe
                ? 'O ficheiro de dados CAMEO está disponível.'
                : 'O ficheiro de dados CAMEO não foi encontrado.'
        });

    } catch (erro) {
        console.error('Erro ao consultar estado CAMEO:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar a fonte CAMEO.'
        });
    }
});

// =====================================================
// CONSULTAR METADADOS DO FICHEIRO
// =====================================================

router.get('/informacao', (req, res) => {
    try {
        if (!fs.existsSync(CAMINHO_CSV)) {
            return res.status(404).json({
                mensagem: 'O ficheiro CAMEO não foi encontrado.'
            });
        }

        const estatisticas = fs.statSync(CAMINHO_CSV);

        return res.json({
            fonte: 'CAMEO Chemicals',
            nome_ficheiro: path.basename(CAMINHO_CSV),
            tamanho_bytes: estatisticas.size,
            ultima_modificacao: estatisticas.mtime,
            formato: 'CSV',
            mensagem: 'Metadados do ficheiro consultados com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao consultar ficheiro CAMEO:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao consultar metadados CAMEO.'
        });
    }
});

// =====================================================
// IMPORTAÇÃO CAMEO
// =====================================================

// A importação duplicada foi desativada.
// A gestão dos pares, dos âmbitos e dos estados de
// validação deve estar centralizada em incompatibilidades.js.
//
// Esta resposta evita que uma chamada antiga do frontend
// execute uma segunda importação com regras diferentes.
router.post('/importar', (req, res) => {
    return res.status(410).json({
        mensagem: 'A importação CAMEO foi centralizada no módulo de incompatibilidades.',
        utilizar: 'POST /incompatibilidades/importar',
        aviso: 'Confirma a correspondência entre as substâncias CAMEO e os produtos ChemSafe antes de importar.'
    });
});

module.exports = router;

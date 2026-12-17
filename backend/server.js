
// ============================================================
// CHEMSAFE - SERVIDOR PRINCIPAL
// ============================================================

// Carrega as variáveis de ambiente do ficheiro .env do backend.
require('dotenv').config();

// A chave dos tokens tem de ser própria e suficientemente longa.
const segredo = process.env.JWT_SECRET || '';

if (segredo.length < 32 || segredo.startsWith('substituir')) {
    throw new Error(
        'Define no .env um JWT_SECRET próprio, com pelo menos 32 caracteres.'
    );
}

// Módulos principais.
const express = require('express');
const cors = require('cors');

// Ligação à base de dados MySQL.
const pool = require('./src/config/database');

// Middleware de autenticação.
// Verifica o token e identifica o utilizador em cada pedido.
const autenticar = require('./src/middleware/auth');

// ============================================================
// ROTAS
// ============================================================

const authRoutes = require('./src/routes/auth');
const produtosRoutes = require('./src/routes/produtos');
const incompatibilidadesRoutes = require('./src/routes/incompatibilidades');
const armazenamentoRoutes = require('./src/routes/armazenamento');
const locaisRoutes = require('./src/routes/locais');
const referenciasArmazenamentoRoutes =
    require('./src/routes/referenciasArmazenamento');

const pubchemRoutes = require('./src/routes/pubchem');
const nistRoutes = require('./src/routes/nist');
const echaRoutes = require('./src/routes/echa');
const cameoRoutes = require('./src/routes/cameo');

const fichasSegurancaRoutes =
    require('./src/routes/fichaseguranca');

const listasRoutes = require('./src/routes/listas');

// ============================================================
// CONFIGURAÇÃO DA APLICAÇÃO
// ============================================================

const app = express();

// Permite pedidos provenientes do frontend.
const origens = (
    process.env.CORS_ORIGIN ||
    'http://localhost:5173,http://127.0.0.1:5173'
).split(',').map(origem => origem.trim());

app.use(cors({ origin: origens }));

// Permite receber dados em formato JSON.
app.use(express.json({ limit: '2mb' }));

// Permite receber dados enviados através de formulários.
app.use(express.urlencoded({
    extended: true,
    limit: '2mb'
}));

// ============================================================
// ROTAS PÚBLICAS
// ============================================================

// Página inicial: confirma que o servidor está ativo.
app.get('/', (req, res) => {
    res.json({
        sucesso: true,
        mensagem: 'Backend do ChemSafe a funcionar!',
        versao: '1.0.0'
    });
});

// Autenticação: registo, login e gestão do perfil.
app.use('/auth', authRoutes);

// ============================================================
// TESTE DA LIGAÇÃO À BASE DE DADOS
// ============================================================

// Esta rota exige autenticação para não expor informações
// da infraestrutura a utilizadores não autenticados.
app.get('/teste-database', autenticar, async (req, res) => {
    try {
        const [resultado] = await pool.query('SELECT 1 AS ligado');

        res.json({
            sucesso: true,
            mensagem: 'Ligação à base de dados estabelecida.',
            resultado: resultado[0]
        });

    } catch (erro) {
        console.error('Erro no teste da base de dados:', erro);

        res.status(500).json({
            sucesso: false,
            mensagem: 'Não foi possível estabelecer ligação à base de dados.'
        });
    }
});

// ============================================================
// ROTAS PROTEGIDAS
// ============================================================

// Catálogo de produtos químicos.
app.use('/produtos', autenticar, produtosRoutes);

// Consulta e gestão de incompatibilidades químicas.
app.use('/incompatibilidades', autenticar, incompatibilidadesRoutes);

// Consulta e gestão do armazenamento.
app.use('/armazenamento', autenticar, armazenamentoRoutes);

// Consulta e gestão dos locais de armazenamento.
app.use('/locais', autenticar, locaisRoutes);

// Referências e recomendações para armazenamento.
app.use(
    '/referencias-armazenamento',
    autenticar,
    referenciasArmazenamentoRoutes
);

// Integração com PubChem.
app.use('/pubchem', autenticar, pubchemRoutes);

// Integração com NIST.
app.use('/nist', autenticar, nistRoutes);

// Integração com ECHA.
app.use('/echa', autenticar, echaRoutes);

// Integração com CAMEO.
app.use('/cameo', autenticar, cameoRoutes);

// Fichas de dados de segurança.
app.use('/fichas-seguranca', autenticar, fichasSegurancaRoutes);

// Listas pessoais de produtos químicos.
app.use('/listas', autenticar, listasRoutes);

// ============================================================
// TRATAMENTO DE ROTAS INEXISTENTES
// ============================================================

app.use((req, res) => {
    res.status(404).json({
        sucesso: false,
        mensagem: 'A rota solicitada não existe.'
    });
});

// ============================================================
// TRATAMENTO GLOBAL DE ERROS
// ============================================================

app.use((erro, req, res, next) => {
    console.error('Erro no servidor:', erro);

    if (res.headersSent) {
        return next(erro);
    }

    res.status(500).json({
        sucesso: false,
        mensagem: 'Ocorreu um erro interno no servidor.'
    });
});

// ============================================================
// ARRANQUE DO SERVIDOR
// ============================================================

const PORT = process.env.PORT || 3000;

const HOST = process.env.HOST || '127.0.0.1';

app.listen(PORT, HOST, () => {
    console.log(`Backend do ChemSafe ativo em http://localhost:${PORT}`);
});

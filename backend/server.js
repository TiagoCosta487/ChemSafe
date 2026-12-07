
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./src/config/database');

const autenticar = require('./src/middleware/auth');

const produtosRoutes = require('./src/routes/produtos');
const incompatibilidadesRoutes = require('./src/routes/incompatibilidades');
const armazenamentoRoutes = require('./src/routes/armazenamento');
const locaisRoutes = require('./src/routes/locais');
const referenciasArmazenamentoRoutes = require('./src/routes/referenciasArmazenamento');
const pubchemRoutes = require('./src/routes/pubchem');
const nistRoutes = require('./src/routes/nist');
const authRoutes = require('./src/routes/auth');
const deeplRoutes = require('./src/routes/deepl');
const echaRoutes = require('./src/routes/echa');
const cameoRoutes = require('./src/routes/cameo');
const fichasSegurancaRoutes = require('./src/routes/fichaseguranca');
const listasRoutes = require('./src/routes/listas');

const app = express();

app.use(cors());
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Backend do ChemSafe a funcionar!'
    });
});

// Testar ligação ao MySQL (apenas utilizadores autenticados)
app.get('/teste-database', autenticar, async (req, res) => {
    try {
        const [resultado] = await pool.query(
            'SELECT DATABASE() AS base_dados'
        );

        res.json({
            mensagem: 'Ligação ao MySQL realizada com sucesso!',
            base_dados: resultado[0].base_dados
        });

    } catch (erro) {
        console.error('Erro na ligação ao MySQL:', erro.message);

        res.status(500).json({
            mensagem: 'Não foi possível ligar ao MySQL.'
        });
    }
});

// Autenticação
app.use('/auth', authRoutes);

// Rotas protegidas
app.use('/produtos', autenticar, produtosRoutes);
app.use('/incompatibilidades', autenticar, incompatibilidadesRoutes);
app.use('/armazenamento', autenticar, armazenamentoRoutes);
app.use('/locais', autenticar, locaisRoutes);
app.use('/referencias-armazenamento', autenticar, referenciasArmazenamentoRoutes);
app.use('/pubchem', autenticar, pubchemRoutes);
app.use('/nist', autenticar, nistRoutes);
app.use('/deepl', deeplRoutes);
app.use('/echa', autenticar, echaRoutes);
app.use('/cameo', autenticar, cameoRoutes);
app.use('/fichas-seguranca', autenticar, fichasSegurancaRoutes);
app.use('/listas', autenticar, listasRoutes);

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Backend do ChemSafe ativo em http://localhost:${PORT}`);
});

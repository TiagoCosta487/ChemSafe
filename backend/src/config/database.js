
const mysql = require('mysql2/promise');
const path = require('path');

// Carregar sempre o .env da pasta backend.
// Isto evita problemas quando o servidor é iniciado
// a partir de uma pasta diferente.
require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
});

// Confirmar que as configurações essenciais existem.
// É preferível detetar o problema no arranque do que
// descobrir mais tarde que uma consulta falha.
const variaveisObrigatorias = [
    'DB_HOST',
    'DB_USER',
    'DB_NAME'
];

const variaveisEmFalta = variaveisObrigatorias.filter(
    variavel => !process.env[variavel]
);

if (variaveisEmFalta.length > 0) {
    throw new Error(
        `Configurações MySQL em falta no .env: ${variaveisEmFalta.join(', ')}`
    );
}

// Criar um pool de ligações reutilizáveis.
// O pool evita abrir uma ligação MySQL nova para
// cada pedido recebido pelo servidor.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
        allowPublicKeyRetrieval:
        ['localhost', '127.0.0.1'].includes(process.env.DB_HOST),

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    // As datas são devolvidas em formato compatível
    // com a utilização habitual de datas no JavaScript.
    dateStrings: false
});

module.exports = pool;

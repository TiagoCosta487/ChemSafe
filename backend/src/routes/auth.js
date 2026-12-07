
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const autenticar = require('../middleware/auth');

const router = express.Router();
 

function criarToken(conta) {
    return jwt.sign(
        {
            conta_ID: conta.conta_ID,
            papel: conta.papel
        },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
    );
}

// Registar conta
router.post('/registar', async (req, res) => {
    const { email, nome_utilizador, password, idioma } = req.body || {};

if (
    typeof email !== 'string' ||
    typeof nome_utilizador !== 'string' ||
    typeof password !== 'string'
) {
    return res.status(400).json({
        mensagem: 'Os dados enviados são inválidos.'
    });
}

    if (!email || !nome_utilizador || !password) {
        return res.status(400).json({
            mensagem: 'Preenche todos os campos obrigatórios.'
        });
    }

    const emailNormalizado = email.trim().toLowerCase();
    const nomeNormalizado = nome_utilizador.trim();
    const idiomaEscolhido = ['pt', 'en', 'es'].includes(idioma)
        ? idioma
        : 'pt';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
        return res.status(400).json({
            mensagem: 'Endereço de email inválido.'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            mensagem: 'A palavra-passe deve ter pelo menos 8 caracteres.'
        });
    }

    if (!nomeNormalizado || nomeNormalizado.length > 100) {
        return res.status(400).json({
            mensagem: 'O nome de utilizador é inválido.'
        });
    }

    let conexao;

    try {
        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [existentes] = await conexao.query(
            'SELECT conta_ID FROM Conta WHERE email = ?',
            [emailNormalizado]
        );

        if (existentes.length > 0) {
            await conexao.rollback();

            return res.status(409).json({
                mensagem: 'Este email já está registado.'
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const [resultado] = await conexao.query(
            `INSERT INTO Conta (email, password_hash, papel)
             VALUES (?, ?, 'utilizador')`,
            [emailNormalizado, passwordHash]
        );

        const contaID = resultado.insertId;

        await conexao.query(
            `INSERT INTO Perfil (conta_ID, nome_utilizador, idioma)
             VALUES (?, ?, ?)`,
            [contaID, nomeNormalizado, idiomaEscolhido]
        );

        await conexao.commit();

        const conta = {
            conta_ID: contaID,
            email: emailNormalizado,
            papel: 'utilizador'
        };

        const token = criarToken(conta);

        return res.status(201).json({
            mensagem: 'Conta criada com sucesso.',
            token,
            utilizador: {
                conta_ID: contaID,
                email: emailNormalizado,
                nome_utilizador: nomeNormalizado,
                papel: 'utilizador',
                idioma: idiomaEscolhido
            }
        });

    } catch (erro) {
        if (conexao) await conexao.rollback();

        console.error('Erro no registo:', erro.message);

        return res.status(500).json({
            mensagem: 'Não foi possível criar a conta.'
        });

    } finally {
        if (conexao) conexao.release();
    }
});

// Iniciar sessão
router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};

if (
    typeof email !== 'string' ||
    typeof password !== 'string'
) {
    return res.status(400).json({
        mensagem: 'Os dados enviados são inválidos.'
    });
}

    if (!email || !password) {
        return res.status(400).json({
            mensagem: 'Introduz o email e a palavra-passe.'
        });
    }

    try {
        const [contas] = await pool.query(
            `SELECT conta_ID, email, password_hash, papel
             FROM Conta
             WHERE email = ?`,
            [email.trim().toLowerCase()]
        );

        if (contas.length === 0) {
            return res.status(401).json({
                mensagem: 'Email ou palavra-passe incorretos.'
            });
        }

        const conta = contas[0];

        const passwordValida = await bcrypt.compare(
            password,
            conta.password_hash
        );

        if (!passwordValida) {
            return res.status(401).json({
                mensagem: 'Email ou palavra-passe incorretos.'
            });
        }

        const [perfis] = await pool.query(
            `SELECT nome_utilizador, idioma, avatar
             FROM Perfil
             WHERE conta_ID = ?`,
            [conta.conta_ID]
        );

        if (perfis.length === 0) {
            return res.status(404).json({
                mensagem: 'Perfil de utilizador não encontrado.'
            });
        }

        const token = criarToken(conta);

        return res.json({
            mensagem: 'Sessão iniciada com sucesso.',
            token,
            utilizador: {
                conta_ID: conta.conta_ID,
                email: conta.email,
                papel: conta.papel,
                ...perfis[0]
            }
        });

    } catch (erro) {
        console.error('Erro no login:', erro.message);

        return res.status(500).json({
            mensagem: 'Não foi possível iniciar sessão.'
        });
    }
});

// Consultar perfil
router.get('/perfil', autenticar, async (req, res) => {
    try {
        const [perfis] = await pool.query(
            `SELECT c.conta_ID, c.email, c.papel,
                    p.nome_utilizador, p.idioma, p.avatar
             FROM Conta c
             INNER JOIN Perfil p ON p.conta_ID = c.conta_ID
             WHERE c.conta_ID = ?`,
            [req.utilizador.conta_ID]
        );

        if (perfis.length === 0) {
            return res.status(404).json({
                mensagem: 'Perfil não encontrado.'
            });
        }

        return res.json(perfis[0]);

    } catch (erro) {
        console.error('Erro ao consultar perfil:', erro.message);

        return res.status(500).json({
            mensagem: 'Erro ao consultar perfil.'
        });
    }
});

// Atualizar perfil
router.put('/perfil', autenticar, async (req, res) => {
    const { nome_utilizador, idioma } = req.body;

    if (!nome_utilizador || !nome_utilizador.trim() ||
        nome_utilizador.trim().length > 100) {
        return res.status(400).json({
            mensagem: 'Nome de utilizador inválido.'
        });
    }

    if (!['pt', 'en', 'es'].includes(idioma)) {
        return res.status(400).json({
            mensagem: 'Idioma inválido.'
        });
    }

    try {
        await pool.query(
            `UPDATE Perfil
             SET nome_utilizador = ?, idioma = ?
             WHERE conta_ID = ?`,
            [
                nome_utilizador.trim(),
                idioma,
                req.utilizador.conta_ID
            ]
        );

        return res.json({
            mensagem: 'Perfil atualizado com sucesso.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar perfil:', erro.message);

        return res.status(500).json({
            mensagem: 'Não foi possível atualizar o perfil.'
        });
    }
});

module.exports = router;

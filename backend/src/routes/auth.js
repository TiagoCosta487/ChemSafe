
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { rateLimit } = require('express-rate-limit');

const pool = require('../config/database');
const autenticar = require('../middleware/auth');

const router = express.Router();
const limitarTentativas = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { mensagem: 'Demasiadas tentativas. Tenta novamente mais tarde.' }
});

// Idiomas atualmente suportados pelo perfil.
const IDIOMAS_VALIDOS = ['pt', 'en', 'es'];

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

// Criar um token que identifica a conta.
// O papel não é guardado no token porque é consultado
// diretamente na tabela Conta em cada pedido autenticado.
function criarToken(conta) {
    return jwt.sign(
        {
            conta_ID: conta.conta_ID
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '8h'
        }
    );
}

// Confirmar que um valor é texto não vazio.
function textoValido(valor) {
    return (
        typeof valor === 'string' &&
        valor.trim().length > 0
    );
}

// =====================================================
// REGISTAR CONTA
// =====================================================

router.post('/registar', limitarTentativas, async (req, res) => {
    let conexao;
    let transacaoIniciada = false;

    try {
        const { email, nome_utilizador, password, idioma } = req.body || {};

        // Validar os campos obrigatórios e os respetivos tipos.
        if (
            !textoValido(email) ||
            !textoValido(nome_utilizador) ||
            !textoValido(password)
        ) {
            return res.status(400).json({
                mensagem: 'Preenche todos os campos obrigatórios.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();
        const nomeNormalizado = nome_utilizador.trim();
        const idiomaEscolhido = idioma || 'pt';

        // Limitar os comprimentos para evitar valores
        // incompatíveis com as colunas da base de dados.
        if (emailNormalizado.length > 254) {
            return res.status(400).json({
                mensagem: 'O endereço de email é demasiado longo.'
            });
        }

        if (nomeNormalizado.length > 100) {
            return res.status(400).json({
                mensagem: 'O nome de utilizador não pode ultrapassar 100 caracteres.'
            });
        }

        if (password.length < 8 || password.length > 128) {
            return res.status(400).json({
                mensagem: 'A palavra-passe deve ter entre 8 e 128 caracteres.'
            });
        }

        // Verificar o formato básico do endereço de email.
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexEmail.test(emailNormalizado)) {
            return res.status(400).json({
                mensagem: 'O endereço de email não é válido.'
            });
        }

        if (!IDIOMAS_VALIDOS.includes(idiomaEscolhido)) {
            return res.status(400).json({
                mensagem: 'O idioma selecionado não é válido.'
            });
        }

        // Nunca permitir que o utilizador escolha o seu papel.
        // Todas as contas criadas publicamente são utilizadores.
        const papel = 'utilizador';

        // Gerar hash da palavra-passe.
        // A palavra-passe original nunca é guardada na BD.
        const passwordHash = await bcrypt.hash(password, 12);

        conexao = await pool.getConnection();

        await conexao.beginTransaction();
        transacaoIniciada = true;

        // Criar a conta.
        const [resultadoConta] = await conexao.query(
            `INSERT INTO Conta
                (email, password_hash, papel)
             VALUES (?, ?, ?)`,
            [
                emailNormalizado,
                passwordHash,
                papel
            ]
        );

        const conta_ID = resultadoConta.insertId;

        // Criar o perfil associado à conta.
        await conexao.query(
            `INSERT INTO Perfil
                (conta_ID, nome_utilizador, idioma)
             VALUES (?, ?, ?)`,
            [
                conta_ID,
                nomeNormalizado,
                idiomaEscolhido
            ]
        );

        await conexao.commit();
        transacaoIniciada = false;

        const conta = {
            conta_ID,
            papel
        };

        const token = criarToken(conta);

        return res.status(201).json({
            mensagem: 'Conta criada com sucesso.',
            token,
            utilizador: {
                conta_ID,
                email: emailNormalizado,
                nome_utilizador: nomeNormalizado,
                idioma: idiomaEscolhido,
                papel
            }
        });

    } catch (erro) {
        if (conexao && transacaoIniciada) {
            await conexao.rollback();
        }

        // O índice UNIQUE do email impede a criação
        // de várias contas com o mesmo endereço.
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Já existe uma conta com este endereço de email.'
            });
        }

        console.error('Erro no registo:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível criar a conta.'
        });

    } finally {
        if (conexao) {
            conexao.release();
        }
    }
});

// =====================================================
// INICIAR SESSÃO
// =====================================================

router.post('/login', limitarTentativas, async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            !textoValido(email) ||
            !textoValido(password)
        ) {
            return res.status(400).json({
                mensagem: 'Indica o email e a palavra-passe.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        // Procurar a conta pelo endereço de email.
        const [contas] = await pool.query(
            `SELECT conta_ID, email, password_hash, papel
             FROM Conta
             WHERE email = ?
             LIMIT 1`,
            [emailNormalizado]
        );

        if (contas.length === 0) {
            return res.status(401).json({
                mensagem: 'Email ou palavra-passe incorretos.'
            });
        }

        const conta = contas[0];

        // Comparar a palavra-passe introduzida com o hash.
        const passwordCorreta = await bcrypt.compare(
            password,
            conta.password_hash
        );

        if (!passwordCorreta) {
            return res.status(401).json({
                mensagem: 'Email ou palavra-passe incorretos.'
            });
        }

        // Obter os dados do perfil.
        const [perfis] = await pool.query(
            `SELECT nome_utilizador, idioma
             FROM Perfil
             WHERE conta_ID = ?
             LIMIT 1`,
            [conta.conta_ID]
        );

        if (perfis.length === 0) {
            return res.status(500).json({
                mensagem: 'A conta não possui um perfil associado.'
            });
        }

        const perfil = perfis[0];

        // O token contém apenas a identificação da conta.
        const token = criarToken(conta);

        return res.json({
            mensagem: 'Sessão iniciada com sucesso.',
            token,
            utilizador: {
                conta_ID: conta.conta_ID,
                email: conta.email,
                nome_utilizador: perfil.nome_utilizador,
                idioma: perfil.idioma,
                papel: conta.papel
            }
        });

    } catch (erro) {
        console.error('Erro no login:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível iniciar sessão.'
        });
    }
});

// =====================================================
// CONSULTAR PERFIL
// =====================================================

router.get('/perfil', autenticar, async (req, res) => {
    try {
        const [perfis] = await pool.query(
            `SELECT
                c.conta_ID,
                c.email,
                c.papel,
                p.nome_utilizador,
                p.avatar,
                p.idioma
             FROM Conta c
             INNER JOIN Perfil p
                ON c.conta_ID = p.conta_ID
             WHERE c.conta_ID = ?
             LIMIT 1`,
            [req.utilizador.conta_ID]
        );

        if (perfis.length === 0) {
            return res.status(404).json({
                mensagem: 'Perfil não encontrado.'
            });
        }

        return res.json(perfis[0]);

    } catch (erro) {
        console.error('Erro ao consultar perfil:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível consultar o perfil.'
        });
    }
});

// =====================================================
// ATUALIZAR PERFIL
// =====================================================

router.put('/perfil', autenticar, async (req, res) => {
    try {
        const { nome_utilizador, idioma } = req.body || {};

        if (
            !textoValido(nome_utilizador) ||
            !textoValido(idioma)
        ) {
            return res.status(400).json({
                mensagem: 'Indica um nome de utilizador e um idioma.'
            });
        }

        const nomeNormalizado = nome_utilizador.trim();

        if (nomeNormalizado.length > 100) {
            return res.status(400).json({
                mensagem: 'O nome de utilizador não pode ultrapassar 100 caracteres.'
            });
        }

        if (!IDIOMAS_VALIDOS.includes(idioma)) {
            return res.status(400).json({
                mensagem: 'O idioma selecionado não é válido.'
            });
        }

        const [resultado] = await pool.query(
            `UPDATE Perfil
             SET nome_utilizador = ?,
                 idioma = ?
             WHERE conta_ID = ?`,
            [
                nomeNormalizado,
                idioma,
                req.utilizador.conta_ID
            ]
        );

        if (resultado.affectedRows === 0) {
            // Verificar se o perfil existe, mesmo quando
            // os valores enviados são iguais aos atuais.
            const [perfis] = await pool.query(
                `SELECT conta_ID
                 FROM Perfil
                 WHERE conta_ID = ?`,
                [req.utilizador.conta_ID]
            );

            if (perfis.length === 0) {
                return res.status(404).json({
                    mensagem: 'Perfil não encontrado.'
                });
            }
        }

        return res.json({
            mensagem: 'Perfil atualizado com sucesso.',
            nome_utilizador: nomeNormalizado,
            idioma
        });

    } catch (erro) {
        console.error('Erro ao atualizar perfil:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível atualizar o perfil.'
        });
    }
});

module.exports = router;

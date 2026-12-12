
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

// =====================================================
// AUTENTICAÇÃO DE UTILIZADORES
// =====================================================

async function autenticar(req, res, next) {
    try {
        const cabecalho = req.headers.authorization;

        // O token deve ser enviado no formato:
        // Authorization: Bearer <token>
        if (
            !cabecalho ||
            !cabecalho.startsWith('Bearer ')
        ) {
            return res.status(401).json({
                mensagem: 'Autenticação necessária.'
            });
        }

        const token = cabecalho.substring(7);

        let dadosToken;

        try {
            // Aceitar apenas tokens assinados com HS256.
            // A validade temporal também é verificada pelo JWT.
            dadosToken = jwt.verify(
                token,
                process.env.JWT_SECRET,
                {
                    algorithms: ['HS256']
                }
            );
        } catch (erroJWT) {
            return res.status(401).json({
                mensagem: 'Token inválido ou expirado.'
            });
        }

        // O token deve conter apenas a identificação
        // da conta necessária para consultar a base de dados.
        const conta_ID = Number(dadosToken.conta_ID);

        if (
            !Number.isInteger(conta_ID) ||
            conta_ID <= 0
        ) {
            return res.status(401).json({
                mensagem: 'Token inválido.'
            });
        }

        // Consultar o papel atual na base de dados.
        // Desta forma, alterações de utilizador para
        // administrador têm efeito sem novo login.
        const [contas] = await pool.query(
            `SELECT conta_ID, papel
             FROM Conta
             WHERE conta_ID = ?
             LIMIT 1`,
            [conta_ID]
        );

        if (contas.length === 0) {
            return res.status(401).json({
                mensagem: 'A conta associada ao token já não existe.'
            });
        }

        const conta = contas[0];

        // Confirmar que o papel corresponde a um dos
        // valores definidos no modelo de permissões.
        if (
            !['utilizador', 'administrador'].includes(conta.papel)
        ) {
            return res.status(403).json({
                mensagem: 'A conta possui um papel inválido.'
            });
        }

        // Disponibilizar a identificação e o papel atual
        // às rotas que necessitam destas informações.
        req.utilizador = {
            conta_ID: conta.conta_ID,
            papel: conta.papel
        };

        next();

    } catch (erro) {
        console.error('Erro na autenticação:', erro);

        return res.status(500).json({
            mensagem: 'Não foi possível verificar a autenticação.'
        });
    }
}

module.exports = autenticar;

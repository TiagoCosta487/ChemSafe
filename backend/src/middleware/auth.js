
const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {
    const cabecalho = req.headers.authorization;

    if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
        return res.status(401).json({
            mensagem: 'Autenticação necessária.'
        });
    }

    const token = cabecalho.substring(7);

    try {
        const dados = jwt.verify(token, process.env.JWT_SECRET);

        if (!dados.conta_ID || !dados.papel) {
            return res.status(401).json({
                mensagem: 'Token inválido.'
            });
        }

        req.utilizador = {
            conta_ID: dados.conta_ID,
            papel: dados.papel
        };

        next();

    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado.'
        });
    }
}

module.exports = autenticar;

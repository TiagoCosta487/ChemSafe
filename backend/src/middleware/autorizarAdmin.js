
function autorizarAdmin(req, res, next) {
    if (!req.utilizador) {
        return res.status(401).json({
            mensagem: 'Autenticação necessária.'
        });
    }

    if (req.utilizador.papel !== 'administrador') {
        return res.status(403).json({
            mensagem: 'Apenas o Administrador pode realizar esta operação.'
        });
    }

    next();
}

module.exports = autorizarAdmin;

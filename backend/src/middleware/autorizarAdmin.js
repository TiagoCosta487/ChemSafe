
function autorizarAdmin(req, res, next) {

    // Este middleware deve ser utilizado depois
    // do middleware autenticar.
    if (!req.utilizador) {
        return res.status(401).json({
            mensagem: 'É necessário iniciar sessão.'
        });
    }

    // O papel foi obtido diretamente da base de dados
    // pelo middleware de autenticação.
    if (req.utilizador.papel !== 'administrador') {
        return res.status(403).json({
            mensagem: 'Apenas o administrador pode executar esta operação.'
        });
    }

    next();
}

module.exports = autorizarAdmin;

const usuarioService = require('../services/usuarioService');

const registrar = (req, res, next) => {
  try {
    const { email, senha } = req.body;
    const novoUsuario = usuarioService.registrarUsuario(email, senha);
    res.status(201).json({
      mensagem: 'Usuário criado com sucesso',
      usuario: novoUsuario
    });
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ erro: error.message });
  }
};

module.exports = { registrar };

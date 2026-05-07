const assinaturaService = require('../services/assinaturaService');

const atualizarAssinaturas = (req, res, next) => {
  try {
    const assinaturas = req.body;
    const emailUsuario = req.usuario.email;
    const preferencias = assinaturaService.salvarAssinaturas(emailUsuario, assinaturas);
    res.status(201).json({ mensagem: 'Plataformas cadastradas com sucesso', plataformas: preferencias });
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

module.exports = { atualizarAssinaturas };

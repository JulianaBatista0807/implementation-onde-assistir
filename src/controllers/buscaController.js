const buscaService = require('../services/buscaService');

const buscarTitulo = (req, res, next) => {
  try {
    const { titulo } = req.query;
    const emailUsuario = req.usuario.email;

    if (!titulo) {
      return res.status(400).json({ erro: 'O parâmetro titulo é obrigatório.' });
    }

    const resultado = buscaService.buscarOndeAssistir(titulo, emailUsuario);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(404).json({ erro: error.message });
  }
};

module.exports = { buscarTitulo };

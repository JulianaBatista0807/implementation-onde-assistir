const authService = require('../services/authService');

const login = (req, res, next) => {
  try {
    const { email, senha } = req.body;
    const token = authService.autenticarUsuario(email, senha);
    res.status(200).json({ token });
  } catch (error) {
    res.status(401).json({ erro: error.message });
  }
};

module.exports = { login };

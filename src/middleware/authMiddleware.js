const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
  }

  try {
    const decodificado = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.usuario = decodificado;
    next();
  } catch (ex) {
    res.status(400).json({ erro: 'Token inválido.' });
  }
};

module.exports = authMiddleware;

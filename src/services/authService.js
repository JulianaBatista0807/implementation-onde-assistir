const crypto = require('crypto');
const { usuarios } = require('../models/mockDatabase');
const jwt = require('jsonwebtoken');

const hashSenha = (senha) => {
  return crypto.createHash('sha256').update(senha).digest('hex');
};

const autenticarUsuario = (email, senha) => {
  const senhaHash = hashSenha(senha);
  const usuario = usuarios.find(u => u.email === email && u.senha === senhaHash);
  
  if (!usuario) {
    throw new Error('Email ou senha inválidos.');
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '1h' }
  );

  return token;
};

module.exports = { autenticarUsuario };

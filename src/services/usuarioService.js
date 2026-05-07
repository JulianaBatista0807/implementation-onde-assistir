const crypto = require('crypto');
const { usuarios } = require('../models/mockDatabase');

const hashSenha = (senha) => {
  return crypto.createHash('sha256').update(senha).digest('hex');
};

const registrarUsuario = (email, senha) => {
  if (!email || !senha) {
    const error = new Error('Email e senha são obrigatórios.');
    error.status = 400;
    throw error;
  }

  const usuarioExistente = usuarios.find(u => u.email === email);
  if (usuarioExistente) {
    const error = new Error('E-mail já está em uso.');
    error.status = 409;
    throw error;
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    email,
    senha: hashSenha(senha),
    assinaturas: []
  };

  usuarios.push(novoUsuario);

  const { senha: _, ...usuarioRetorno } = novoUsuario;
  return usuarioRetorno;
};

module.exports = { registrarUsuario };

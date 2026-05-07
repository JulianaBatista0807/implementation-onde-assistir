const { usuarios } = require('../models/mockDatabase');

const salvarAssinaturas = (email, assinaturas) => {
  const usuario = usuarios.find(u => u.email === email);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  if (!Array.isArray(assinaturas)) {
    throw new Error('Assinaturas devem ser enviadas em um array.');
  }

  usuario.assinaturas = assinaturas;
  return usuario.assinaturas;
};

module.exports = { salvarAssinaturas };

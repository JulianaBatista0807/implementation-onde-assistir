const { catalogo, usuarios } = require('../models/mockDatabase');

const buscarOndeAssistir = (titulo, emailUsuario) => {
  const usuario = usuarios.find(u => u.email === emailUsuario);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  const tituloEncontrado = catalogo.find(item => 
    item.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (!tituloEncontrado) {
    throw new Error('Título não encontrado no catálogo.');
  }

  const assinaturasUsuario = usuario.assinaturas || [];
  
  const opcoesDisponiveis = tituloEncontrado.disponivelEm.map(plataforma => {
    return {
      plataforma,
      assinante: assinaturasUsuario.includes(plataforma)
    };
  });

  const assinaAlguma = opcoesDisponiveis.some(opcao => opcao.assinante);

  return {
    titulo: tituloEncontrado.titulo,
    opcoes: opcoesDisponiveis,
    mensagem: assinaAlguma 
      ? 'Você já possui assinatura para assistir a este título!'
      : 'Você não assina nenhuma das plataformas onde este título está disponível.'
  };
};

module.exports = { buscarOndeAssistir };

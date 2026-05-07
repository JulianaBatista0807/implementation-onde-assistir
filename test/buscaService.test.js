const { expect } = require('chai');
const { usuarios } = require('../src/models/mockDatabase');
const buscaService = require('../src/services/buscaService');

describe('BuscaService Unit Tests', () => {
  beforeEach(() => {
    // Limpa o mock de usuários e adiciona um usuário de teste
    usuarios.length = 0;
    usuarios.push({
      email: 'user@test.com',
      senha: 'hashedpassword',
      assinaturas: ['Prime Video']
    });
  });

  it('deve retornar as plataformas e indicar se o usuário é assinante (Caso: Assinante)', () => {
    const titulo = 'Gen V';
    const email = 'user@test.com';
    
    const result = buscaService.buscarOndeAssistir(titulo, email);

    expect(result.titulo).to.equal('Gen V');
    expect(result.opcoes).to.be.an('array');
    expect(result.opcoes[0]).to.deep.equal({
      plataforma: 'Prime Video',
      assinante: true
    });
    expect(result.mensagem).to.equal('Você já possui assinatura para assistir a este título!');
  });

  it('deve retornar as plataformas e indicar que o usuário não é assinante (Caso: Não Assinante)', () => {
    const titulo = 'Scream Queens';
    const email = 'user@test.com'; // O usuário só assina Prime Video, Scream Queens está no Star+
    
    const result = buscaService.buscarOndeAssistir(titulo, email);

    expect(result.titulo).to.equal('Scream Queens');
    expect(result.opcoes[0]).to.deep.equal({
      plataforma: 'Star+',
      assinante: false
    });
    expect(result.mensagem).to.equal('Você não assina nenhuma das plataformas onde este título está disponível.');
  });

  it('deve retornar as plataformas mistas se o título estiver em várias e o usuário assinar algumas', () => {
    const titulo = 'House'; // House está em Prime Video, Max, Globoplay
    const email = 'user@test.com'; // Usuário assina Prime Video
    
    const result = buscaService.buscarOndeAssistir(titulo, email);

    expect(result.titulo).to.equal('House');
    const primeVideoOpcao = result.opcoes.find(o => o.plataforma === 'Prime Video');
    const maxOpcao = result.opcoes.find(o => o.plataforma === 'Max');
    
    expect(primeVideoOpcao.assinante).to.be.true;
    expect(maxOpcao.assinante).to.be.false;
    expect(result.mensagem).to.equal('Você já possui assinatura para assistir a este título!');
  });

  it('deve lançar erro se o título não for encontrado', () => {
    const titulo = 'NonExistentMovie';
    const email = 'user@test.com';

    expect(() => buscaService.buscarOndeAssistir(titulo, email)).to.throw('Título não encontrado no catálogo.');
  });

  it('deve lançar erro se o usuário não for encontrado', () => {
    const titulo = 'Gen V';
    const email = 'nonexistent@test.com';

    expect(() => buscaService.buscarOndeAssistir(titulo, email)).to.throw('Usuário não encontrado.');
  });
});

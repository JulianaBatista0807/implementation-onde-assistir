const { expect } = require('chai');
const { usuarios } = require('../src/models/mockDatabase');
const assinaturaService = require('../src/services/assinaturaService');

describe('AssinaturaService Unit Tests', () => {
  beforeEach(() => {
    // Limpa o mock de usuários e adiciona um usuário de teste
    usuarios.length = 0;
    usuarios.push({
      id: 1,
      email: 'user@test.com',
      senha: 'hashed_password',
      assinaturas: []
    });
  });

  it('deve salvar as plataformas do usuário com sucesso', () => {
    const email = 'user@test.com';
    const novasAssinaturas = ['Netflix', 'Prime Video', 'Max'];

    const result = assinaturaService.salvarAssinaturas(email, novasAssinaturas);

    expect(result).to.deep.equal(novasAssinaturas);
    expect(usuarios[0].assinaturas).to.deep.equal(novasAssinaturas);
  });

  it('deve sobrescrever as plataformas existentes', () => {
    const email = 'user@test.com';
    usuarios[0].assinaturas = ['Disney+'];

    const novasAssinaturas = ['Prime Video', 'Max'];
    assinaturaService.salvarAssinaturas(email, novasAssinaturas);

    expect(usuarios[0].assinaturas).to.deep.equal(novasAssinaturas);
    expect(usuarios[0].assinaturas).to.not.contain('Disney+');
  });

  it('deve lançar erro se o usuário não for encontrado', () => {
    const email = 'nonexistent@test.com';
    const novasAssinaturas = ['Netflix'];

    expect(() => assinaturaService.salvarAssinaturas(email, novasAssinaturas)).to.throw('Usuário não encontrado.');
  });

  it('deve lançar erro se o payload não for um array', () => {
    const email = 'user@test.com';
    const payloadInvalido = 'Netflix'; // String em vez de array

    expect(() => assinaturaService.salvarAssinaturas(email, payloadInvalido)).to.throw('Assinaturas devem ser enviadas em um array.');
  });
});

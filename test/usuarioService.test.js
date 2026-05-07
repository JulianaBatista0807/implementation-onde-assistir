const { expect } = require('chai');
const { usuarios } = require('../src/models/mockDatabase');
const usuarioService = require('../src/services/usuarioService');

describe('UsuarioService Unit Tests', () => {
  beforeEach(() => {
    // Limpa o mock de usuários antes de cada teste
    usuarios.length = 0;
  });

  it('deve registrar um novo usuário com sucesso', () => {
    const email = 'test@example.com';
    const senha = 'password123';
    const result = usuarioService.registrarUsuario(email, senha);

    expect(result).to.have.property('id');
    expect(result.email).to.equal(email);
    expect(result).to.not.have.property('senha');
    expect(usuarios).to.have.lengthOf(1);
  });

  it('deve hashear a senha do usuário', () => {
    const email = 'test@example.com';
    const senha = 'password123';
    usuarioService.registrarUsuario(email, senha);

    expect(usuarios[0].senha).to.not.equal(senha);
    expect(usuarios[0].senha).to.have.lengthOf(64); // SHA256 hex length
  });

  it('deve lançar erro se o email ou senha estiverem faltando', () => {
    expect(() => usuarioService.registrarUsuario('', 'password')).to.throw('Email e senha são obrigatórios.');
    expect(() => usuarioService.registrarUsuario('email@test.com', '')).to.throw('Email e senha são obrigatórios.');
  });

  it('deve lançar erro se o e-mail já estiver em uso', () => {
    const email = 'duplicate@example.com';
    usuarioService.registrarUsuario(email, 'password');
    
    try {
      usuarioService.registrarUsuario(email, 'otherpassword');
      expect.fail('Deveria ter lançado um erro');
    } catch (error) {
      expect(error.message).to.equal('E-mail já está em uso.');
      expect(error.status).to.equal(409);
    }
  });
});

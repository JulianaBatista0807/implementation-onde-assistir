const { expect } = require('chai');
const { usuarios } = require('../src/models/mockDatabase');
const authService = require('../src/services/authService');
const usuarioService = require('../src/services/usuarioService');

describe('AuthService Unit Tests', () => {
  beforeEach(() => {
    // Limpa o mock de usuários antes de cada teste
    usuarios.length = 0;
  });

  it('deve autenticar um usuário com sucesso e retornar um token', () => {
    const email = 'login@test.com';
    const senha = 'password123';
    
    // Registrar o usuário primeiro
    usuarioService.registrarUsuario(email, senha);

    const token = authService.autenticarUsuario(email, senha);

    expect(token).to.be.a('string');
    expect(token.split('.')).to.have.lengthOf(3); // JWT structure
  });

  it('deve lançar erro genérico para e-mail inexistente', () => {
    const email = 'nonexistent@test.com';
    const senha = 'password123';

    expect(() => authService.autenticarUsuario(email, senha)).to.throw('Email ou senha inválidos.');
  });

  it('deve lançar erro genérico para senha incorreta', () => {
    const email = 'login@test.com';
    const senhaCorreta = 'password123';
    const senhaErrada = 'wrongpassword';
    
    // Registrar o usuário
    usuarioService.registrarUsuario(email, senhaCorreta);

    expect(() => authService.autenticarUsuario(email, senhaErrada)).to.throw('Email ou senha inválidos.');
  });
});

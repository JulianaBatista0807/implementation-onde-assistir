const request = require('supertest');
const { expect } = require('chai');
const app = require('../src/app');
const { usuarios } = require('../src/models/mockDatabase');

describe('Usuario API Tests', () => {
  beforeEach(() => {
    usuarios.length = 0;
  });

  describe('POST /usuarios', () => {
    it('deve retornar 201 e mensagem de sucesso ao cadastrar usuário válido', async () => {
      const res = await request(app)
        .post('/usuarios')
        .send({
          email: 'api-test@example.com',
          senha: 'password123'
        });

      expect(res.status).to.equal(201);
      expect(res.body).to.have.property('mensagem', 'Usuário criado com sucesso');
      expect(res.body.usuario).to.have.property('email', 'api-test@example.com');
      expect(res.body.usuario).to.not.have.property('senha');
    });

    it('deve retornar 409 quando o e-mail já existe', async () => {
      // Cadastra o primeiro
      await request(app)
        .post('/usuarios')
        .send({
          email: 'duplicate@example.com',
          senha: 'password123'
        });

      // Tenta cadastrar o segundo com mesmo e-mail
      const res = await request(app)
        .post('/usuarios')
        .send({
          email: 'duplicate@example.com',
          senha: 'password456'
        });

      expect(res.status).to.equal(409);
      expect(res.body).to.have.property('erro', 'E-mail já está em uso.');
    });

    it('deve retornar 400 quando campos obrigatórios estão faltando', async () => {
      const res = await request(app)
        .post('/usuarios')
        .send({
          email: 'missing-password@example.com'
        });

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property('erro', 'Email e senha são obrigatórios.');
    });
  });
});

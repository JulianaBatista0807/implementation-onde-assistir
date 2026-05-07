# Onde Assistir API

API REST para ajudar os usuários a descobrir em qual plataforma de streaming uma série ou filme está disponível, cruzando a disponibilidade com as assinaturas atuais do usuário.

## Pré-requisitos

- Node.js (v14+ recomendado)
- npm

## Instalação

1. Clone o repositório ou baixe os arquivos.
2. Na raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo `.env` baseado no `.env.example`:
   ```bash
   cp .env.example .env
   ```

## Como rodar o projeto

Para iniciar o servidor em modo de desenvolvimento (usando nodemon):
```bash
npm run dev
```

Para iniciar o servidor em modo de produção:
```bash
npm start
```

O servidor rodará por padrão em `http://localhost:3000`.

## Testes

Para executar os testes unitários e de API:
```bash
npm test
```
Este comando gera um relatório detalhado na pasta `mochawesome-report`.

## Documentação da API (Swagger)

A documentação interativa das rotas pode ser acessada através do Swagger UI.

Com a aplicação rodando, acesse em seu navegador:
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Principais Endpoints

- `POST /usuarios`: Criação de uma conta de usuário
- `POST /login`: Autenticação (retorna JWT)
- `POST /plataformasUsuarios`: Salva as plataformas que o usuário assina (requer JWT)
- `GET /plataforma?titulo={nome}`: Retorna onde o título está disponível e se o usuário possui a assinatura correspondente (requer JWT)

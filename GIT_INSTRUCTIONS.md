# Instruções de Git - Cadastro de Plataformas

Como o ambiente não possui conectividade direta com o Git remoto, aqui estão os comandos que devem ser executados para criar a branch, commitar as alterações e simular a criação de um PR.

## 1. Criar nova branch
```bash
git checkout -b feature/cadastrar-plataformas
```

## 2. Adicionar arquivos e commitar
```bash
git add src/routes/index.js
git add src/controllers/assinaturaController.js
git add test/assinaturaService.test.js
git add README.md
git commit -m "feat: implementar endpoint POST /plataformasUsuarios para cadastro de assinaturas"
```

## 3. Push para o repositório remoto (quando disponível)
```bash
git push origin feature/cadastrar-plataformas
```

## 4. Criar Pull Request
O PR deve ser aberto da branch `feature/cadastrar-plataformas` para a `main`.

**Título:** feat: Implementação do Cadastro de Plataformas de Streaming
**Descrição:** 
- Implementado endpoint `POST /plataformasUsuarios`.
- Adicionado middleware de autenticação JWT.
- Implementado tratamento de payload como array de strings.
- Adicionados testes de unidade para o serviço de assinaturas.
- Atualizado README com a nova rota.

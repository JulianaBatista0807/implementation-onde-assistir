# Pull Request: Implementação da Busca de Plataformas por Título

## Descrição
Este PR implementa o endpoint `GET /plataforma`, que permite aos usuários buscar por um título (série ou filme) e verificar em quais plataformas ele está disponível. O sistema cruza essa informação com as assinaturas cadastradas do usuário para informar se ele já possui acesso a alguma das plataformas listadas.

## Mudanças Realizadas
- **Rotas:** 
  - Alterada a montagem do roteador de busca de `/busca` para `/plataforma` no arquivo `src/routes/index.js` para atender aos requisitos da User Story.
  - O endpoint exige autenticação via JWT (protegido por `authMiddleware`).
- **Serviços:**
  - Implementada/validada a lógica em `buscaService.js` para buscar no catálogo e cruzar com os dados do usuário.
  - Adicionado campo `assinante` (booleano) para cada plataforma retornada.
  - Adicionada uma mensagem clara informando se o usuário possui ou não assinatura para o título pesquisado.
- **Testes:**
  - Criado o arquivo `test/buscaService.test.js` com testes unitários cobrindo:
    - Busca com sucesso onde o usuário é assinante.
    - Busca com sucesso onde o usuário não é assinante.
    - Busca de títulos disponíveis em múltiplas plataformas.
    - Erro ao buscar título inexistente.
    - Erro ao buscar com usuário inexistente.

## Como Testar
1. Execute os testes unitários: `npm test test/buscaService.test.js`
2. Verifique se o endpoint `GET /plataforma?titulo={nome}` responde corretamente (necessário token de autenticação).

## Branch de Origem
`feat/busca-plataforma`

# Setup — Trivia Dataverse

## Pré-requisitos

- Node.js >= 16.x (recomendado >= 20.x)
- npm ou yarn
- Git

## Instalação

```bash
git clone https://github.com/elizfab-techlab/SAP012-triviadataverse.git
cd SAP012-triviadataverse
npm install
```

## Comandos disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm test` | Executa testes unitários |
| `npm run lint` | Verifica padrões de código |

## Variáveis de ambiente

Crie um arquivo `.env` na raiz (nunca commitado) com as variáveis necessárias. Exemplo:

```bash
# .env
API_KEY=sua_chave_aqui
API_URL=https://api.exemplo.com
```

## Convencões

- Código em inglês ou português conforme escopo.
- Commits descritivos.
- Branch principal: `main`.

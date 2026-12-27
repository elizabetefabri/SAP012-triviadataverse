# Como rodar

Precisa do Node 22 e do npm.

```bash
git clone https://github.com/elizabetefabri/SAP012-triviadataverse.git
cd SAP012-triviadataverse
npm install
npm run dev
```

Abra http://localhost:3000. Não há variáveis de ambiente.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o projeto para desenvolver |
| `npm run lint` | Confere o padrão do código |
| `npm run typecheck` | Confere os tipos |
| `npm test` | Roda os testes |
| `npm run test:coverage` | Roda os testes e exige 80% de cobertura |
| `npm run build` e `npm start` | Gera o site na pasta `out` e abre |

## Publicação

O arquivo `.github/workflows/ci.yml` confere o projeto e publica no GitHub Pages a cada envio para a `main`. Nas configurações do repositório, em **Settings > Pages**, a origem precisa ser **GitHub Actions**.

Endereço: https://elizabetefabri.github.io/SAP012-triviadataverse/

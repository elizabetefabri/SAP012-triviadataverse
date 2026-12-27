# Arquitetura

## Stack

| Item | Escolha | Por quê |
| --- | --- | --- |
| Framework | Next.js (App Router) | Páginas prontas em HTML e componentes React no mesmo projeto |
| Linguagem | TypeScript | O erro de tipo aparece antes de publicar |
| Estilo | CSS Modules e variáveis CSS | Mantém as cores e o layout originais sem biblioteca visual |
| Testes | Jest e Testing Library, 80% de cobertura | Exigência dos critérios |
| Publicação | GitHub Pages | Gratuita, no mesmo lugar do código, a cada envio para a `main` |

## Site estático

O GitHub Pages publica arquivos, sem servidor. Por isso o build usa `output: 'export'` e gera a pasta `out`.

- O site fica em `/SAP012-triviadataverse`. Esse caminho entra no build por `PAGES_BASE_PATH`; no computador, o projeto abre na raiz.
- As imagens de `public` passam por `src/lib/asset.ts`, que acrescenta esse caminho.

## Estrutura de pastas

As pastas estão no [README](../README.md#estrutura). A página (`app`) monta os componentes, os componentes chamam `lib`, e `lib` não conhece a tela. Assim a regra é testada sem abrir a página.

## De onde vêm os dados

| Projeto | Dados |
| --- | --- |
| Text | Só o que a pessoa digita |
| Trivia, Coffee, Best Movie | Arquivos do próprio projeto |
| Movie | `src/data/movies.json` |
| Chat | Arquivo do projeto e respostas prontas; OpenAI só com servidor |
| Burger | `src/data/*.json`, com as mudanças no navegador |
| Burger Mock | PostgreSQL no computador; cardápio em JSON no GitHub Pages |

## Regras que valem para todos

- Chave de API nunca vai para o navegador nem para o Git.
- Senha nunca é guardada como texto.
- Texto digitado pela usuária aparece como texto, nunca como HTML.
- Funciona no celular, com teclado, com foco visível e contraste AA.
- Segue o grid padrão: 6, 10 ou 30 colunas, com até 1440px.
- Cores, imagens e layout iguais aos do bootcamp. Exceção: o Burger tem marca própria, no lugar de Burger Queen.

# Trivia Dataverse

Quiz de tecnologia: dez perguntas em ordem sorteada, resposta na hora e ranking no navegador.

**No ar:** https://elizabetefabri.github.io/SAP012-triviadataverse/

![Tela de uma pergunta respondida, com o aviso da resposta certa](docs/tela.png)

## Sobre

Fiz a primeira versão no bootcamp da Laboratória, em JavaScript puro. Esta é a versão nova em Next.js, com o mesmo visual.

| Antes | Agora |
| --- | --- |
| 3 perguntas fixas, na mesma ordem | 10 perguntas, com ordem e alternativas sorteadas |
| Todas em uma página | Uma por vez, com a resposta na hora |
| O nome se perdia ao trocar de página | Aparece no resultado e no ranking |
| Resposta errada sobre o ChatGPT | Corrigida: OpenAI |
| Texto claro nos botões, difícil de ler | Texto escuro, com contraste AA |

## Funcionalidades

- Boas-vindas com o nome de quem joga
- Dez perguntas, com ordem e alternativas sorteadas
- Aviso de certo ou errado logo depois da resposta
- Resultado e ranking guardados no navegador

## Dados

As perguntas estão em `src/data/questions.ts`. O ranking fica só no navegador de quem jogou.

## Tecnologias

Next.js 16, React 19, TypeScript, CSS Modules, Jest, Testing Library, GitHub Actions e GitHub Pages.

## Como rodar

Precisa do Node 22 e do npm.

```bash
git clone https://github.com/elizabetefabri/SAP012-triviadataverse.git
cd SAP012-triviadataverse
npm install
npm run dev
```

Abra http://localhost:3000. Os outros comandos estão em [docs/SETUP.md](docs/SETUP.md).

## Estrutura

```txt
src/
├── app/          # páginas, layout e estilos globais
├── components/   # partes da tela
├── data/         # dados do projeto
├── lib/          # regras, sem tela
└── styles/       # grid padrão
public/           # imagens
tests/            # testes das regras e das telas
docs/             # documentação
```

## Testes

```bash
npm test
npm run test:coverage   # exige 80% de cobertura
```

## Publicação

Cada envio para a `main` passa por lint, tipos, testes e build no GitHub Actions. Se tudo passar, o site é publicado no GitHub Pages.

## Decisões

- **Um redutor controla a partida.** Cada ação só vale na fase certa, então não dá para pontuar duas vezes na mesma pergunta.
- **Ranking no navegador.** Sem login, não há dado pessoal guardado em servidor.
- **Grid de 6, 10 e 30 colunas**, com conteúdo de até 1440px, igual ao do meu portfólio.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Arquitetura](docs/ARQUITETURA.md) | Stack, pastas e regras comuns |
| [Fluxograma](docs/FLUXOGRAMA.md) | A ordem dos passos e o arquivo de cada um |
| [Pseudocódigo](docs/PSEUDOCODIGO.md) | As regras de cada função |
| [Critérios](docs/CRITERIOS.md) | O que precisa funcionar |
| [Backend](docs/BACKEND.md) | De onde vêm os dados |
| [Como rodar](docs/SETUP.md) | Comandos, variáveis e publicação |
| [Melhorias](docs/MELHORIAS.md) | Ideias para depois |

## Outros projetos Dataverse

[Text](https://github.com/elizabetefabri/SAP012-textdataverse) · [Coffee](https://github.com/elizabetefabri/SAP012-coffeedataverse) · [Best Movie](https://github.com/elizabetefabri/SAP012-bestmoviedataverse) · [Movie](https://github.com/elizabetefabri/SAP012-moviedataverse) · [Chat](https://github.com/elizabetefabri/SAP012-chatdataverse) · [Burger](https://github.com/elizabetefabri/SAP012-burgerdataverse) · [Burger Mock](https://github.com/elizabetefabri/SAP012-burgermockdataverse)

## Autora

Elizabete Fabri · [Portfólio](https://elizabetesousafabri.com.br) · [LinkedIn](https://www.linkedin.com/in/elizabetefabri)

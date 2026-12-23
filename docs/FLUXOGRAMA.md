# Fluxograma — Trivia Dataverse

## Visão geral

```mermaid
flowchart TD
    A[Usuário acessa a aplicação] --> B{Carregar dados}
    B -->|Sucesso| C[Renderizar catálogo/lista]
    B -->|Erro| D[Exibir mensagem de erro]
    C --> E[Usuário aplica filtro/ordenação]
    E --> F[Atualizar visualização]
    F --> G[Usuário seleciona item]
    G --> H[Exibir detalhes]
    H --> I[Usuário retorna ao catálogo]
```

## Fluxo de dados

1. A aplicação carrega o dataset de perguntas.
2. Os dados são transformados em objetos/modelos internos.
3. A camada de visualização renderiza cards ou lista.
4. Interações do usuário disparam funções de filtro/ordenação.
5. O estado da UI é atualizado sem recarregar a página.

## Subfluxos

### Filtro

```mermaid
flowchart LR
    A[Input do usuário] --> B[Validar termo]
    B --> C[Aplicar função de filtro]
    C --> D[Retornar itens correspondentes]
    D --> E[Renderizar resultados]
```

### Detalhe

```mermaid
flowchart LR
    A[Clique no item] --> B[Identificar ID]
    B --> C[Buscar objeto no dataset]
    C --> D[Exibir modal ou nova página]
```

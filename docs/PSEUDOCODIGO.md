# Pseudocódigo — Trivia Dataverse

## Inicialização

```
FUNÇÃO iniciarAplicacao()
  carregarDataset()
  renderizarCabecalho()
  renderizarLista()
  configurarEventos()
FIM
```

## Renderizar lista

```
FUNÇÃO renderizarLista(itens)
  limparContainer()
  PARA CADA item EM itens FAÇA
    card = criarCard(item)
    adicionarEventoClick(card, item.id)
    container.adicionar(card)
  FIM PARA
FIM
```

## Filtrar

```
FUNÇÃO filtrar(itens, termo, criterio)
  resultado = []
  PARA CADA item EM itens FAÇA
    SE item[criterio] CONTÉM termo ENTÃO
      resultado.adicionar(item)
    FIM SE
  FIM PARA
  RETORNAR ordenar(resultado, criterioOrdenacao)
FIM
```

## Ordenar

```
FUNÇÃO ordenar(itens, criterio, direcao)
  RETORNAR itens.ordenar((a, b) =>
    SE direcao == 'asc' ENTÃO
      RETORNAR a[criterio] - b[criterio]
    SENÃO
      RETORNAR b[criterio] - a[criterio]
    FIM SE
  )
FIM
```

## Exibir detalhes

```
FUNÇÃO exibirDetalhes(id)
  item = dataset.encontrar(id)
  SE item EXISTE ENTÃO
    renderizarModal(item)
  SENÃO
    exibirErro('Item não encontrado')
  FIM SE
FIM
```

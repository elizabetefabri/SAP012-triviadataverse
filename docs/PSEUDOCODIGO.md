# Pseudocódigo

## Sorteio

```
FUNCAO embaralhar(lista):
  copiar a lista
  PARA i do último até o segundo:
    j = posição sorteada entre 0 e i
    trocar i com j
  RETORNAR cópia
```

É o Fisher-Yates. Ordenar com `Math.random() - 0.5` parece igual, mas favorece algumas ordens.

## Começar

```
FUNCAO comecar(nome):
  SE nome vazio: avisar e parar
  perguntas = embaralhar(perguntas), cada uma com alternativas embaralhadas
  pontos = 0
  mostrar a primeira
```

## Conferir

```
FUNCAO conferir():
  SE nenhuma marcada OU já conferida: parar
  SE marcada == certa: pontos += 1
  mostrar Acertou, ou Errou com a resposta certa
```

## Avançar

```
FUNCAO avancar():
  SE há outra pergunta: mostrar a próxima, sem nada marcado
  SENAO: guardar no ranking e mostrar o resultado
```

## Ranking

```
FUNCAO guardar(resultado):
  juntar aos anteriores
  ordenar por pontos; no empate, quem jogou antes fica na frente
  manter os 5 primeiros
```

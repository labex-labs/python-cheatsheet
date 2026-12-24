---
title: 'Função Embutida any() do Python - Folha de Dicas Python'
description: 'Retorna Verdadeiro se qualquer elemento do iterável for verdadeiro. Se o iterável estiver vazio, retorna Falso.'
---

# Função built-in any() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#any)**
>
> Retorna True se qualquer elemento do iterável for verdadeiro. Se o iterável estiver vazio, retorna False.

## Introdução

A função `any()` em Python é uma função built-in que verifica se pelo menos um elemento em um iterável é `True`. Ela retorna `True` se qualquer elemento for avaliado como verdadeiro e `False` se o iterável estiver vazio ou todos os elementos forem falsos. Isso é útil para determinar rapidamente se uma condição é atendida por qualquer item em uma coleção.

## Exemplos

```python
# Todos os valores são falsos
any([0, '', False])

# Contém um valor verdadeiro (2)
any([0, 2, False])

# Um iterável vazio é considerado False
any([])
```

```output
False
True
False
```

## Links relevantes

- [Cheat Sheet: Fluxo de Controle](/cheatsheet/control-flow)
- [Cheat Sheet: Compreensões](/cheatsheet/comprehensions)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

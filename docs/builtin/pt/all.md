---
title: 'Função Embutida all() do Python - Folha de Dicas Python'
description: 'Retorna Verdadeiro se todos os elementos do iterável forem verdadeiros (ou se o iterável estiver vazio).'
---

# Função built-in all() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#all)**
>
> Retorna True se todos os elementos do iterável forem verdadeiros (ou se o iterável estiver vazio).

## Introdução

A função `all()` em Python é uma função built-in que verifica se todos os elementos em um iterável são `True`. Ela retorna `True` se cada elemento for avaliado como verdadeiro, ou se o iterável estiver vazio. Isso é útil para validar condições em uma coleção de itens, como verificar se todos os números em uma lista são positivos ou se todos os campos obrigatórios em um formulário estão preenchidos.

## Exemplos

```python
# Todos os valores são truthy
all([1, 2, 3])

# Contém um valor falsy (0)
all([1, 0, 3])

# Contém um valor falsy (string vazia)
all(['a', '', 'c'])

# Um iterável vazio é considerado True
all([])
```

```output
True
False
False
True
```

## Links relevantes

- [Cheat Sheet: Controle de Fluxo](/cheatsheet/control-flow)
- [Cheat Sheet: Compreensões](/cheatsheet/comprehensions)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [any()](/builtin/any)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

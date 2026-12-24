---
title: 'Função Embutida len() do Python - Folha de Dicas Python'
description: 'Retorna o comprimento (o número de itens) de um objeto. O argumento pode ser uma sequência (como string, bytes, tupla, lista ou range) ou uma coleção (como dicionário, conjunto ou frozenset).'
---

# Função built-in Python len()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#len)**
>
> Retorna o comprimento (o número de itens) de um objeto. O argumento pode ser uma sequência (como uma string, bytes, [tuple](/builtin/tuple), [list](/builtin/list), ou [range](/builtin/range)) ou uma coleção (como um [dictionary](/builtin/dict), [set](/builtin/set), ou [frozen set](/builtin/frozenset)).

## Introdução

A função `len()` em Python é uma função built-in que retorna o número de itens (comprimento) em um objeto. O objeto pode ser uma sequência (como uma string, lista, tupla) ou uma coleção (como um dicionário ou conjunto).

## Exemplo

Retorna o número de itens de um objeto:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Teste de vazio

> **Teste de vazio**
>
> O teste de vazio de strings, listas, dicionários, etc., não deve usar
> `len`, mas sim preferir a avaliação booleana direta.

```python
a = [1, 2, 3]

# ruim
if len(a) > 0:  # avalia para True
    print("a lista não está vazia!")

# bom
if a:  # avalia para True
    print("a lista não está vazia!")
```

```output
a lista não está vazia!
a lista não está vazia!
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Dicionários](/cheatsheet/dictionaries)
- [Cheat Sheet: Conjuntos](/cheatsheet/sets)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

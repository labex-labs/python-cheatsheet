---
title: 'Função Embutida list() do Python - Guia Rápido Python'
description: 'Em vez de ser uma função, list é na verdade um tipo de sequência mutável, conforme documentado em Listas e Tipos de Sequência — list, tuple, range.'
---

# Função built-in list() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#list)**
>
> Em vez de ser uma função, list é na verdade um tipo de sequência mutável, conforme documentado em Listas e Tipos de Sequência — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Introdução

Em Python, `list` não é uma função, mas sim um tipo de sequência mutável built-in. Isso significa que é uma estrutura de dados que pode conter uma coleção ordenada de itens, e você pode alterar seu conteúdo. Você pode criar uma lista usando colchetes `[]` ou o construtor `list()`.

## Exemplos

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Links Relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Comprehensions Passo a Passo](/blog/python-comprehensions-step-by-step)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

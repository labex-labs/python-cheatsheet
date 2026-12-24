---
title: 'Função Embutida Python min() - Folha de Dicas Python'
description: 'Retorna o menor item em um iterável ou o menor de dois ou mais argumentos.'
---

# Função built-in min() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#min)**
>
> Retorna o menor item em um iterável ou o menor de dois ou mais argumentos.

## Introdução

A função `min()` é o oposto de [max()](/builtin/max). Ela pode ser usada de duas maneiras:

1. Com um iterável (como uma [list](/builtin/list) ou [tuple](/builtin/tuple)), ela retorna o menor item.
2. Com dois ou mais argumentos, ela retorna o menor entre eles.

### Exemplos

**Encontrando o mínimo em um iterável:**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**Encontrando o mínimo de vários argumentos:**

```python
print(min(10, 20, 5))
```

```output
5
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

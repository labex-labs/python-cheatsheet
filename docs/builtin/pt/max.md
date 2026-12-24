---
title: 'Função Embutida max() do Python - Folha de Dicas Python'
description: 'Retorna o maior item em um iterável ou o maior de dois ou mais argumentos.'
---

# Função built-in max() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#max)**
>
> Retorna o maior item em um iterável ou o maior de dois ou mais argumentos.

## Introdução

A função `max()` pode ser usada de duas maneiras:

1. Com um iterável (como uma [lista](/builtin/list) ou [tupla](/builtin/tuple)), ela retorna o maior item.
2. Com dois ou mais argumentos, ela retorna o maior entre eles.

### Exemplos

**Encontrando o máximo em um iterável:**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**Encontrando o máximo de vários argumentos:**

```python
print(max(10, 20, 5))
```

```output
20
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

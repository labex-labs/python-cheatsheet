---
title: 'Función incorporada max() de Python - Hoja de trucos de Python'
description: 'Devuelve el elemento más grande en un iterable o el mayor de dos o más argumentos.'
---

# Función incorporada max() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#max)**
>
> Devuelve el elemento más grande en un iterable o el más grande de dos o más argumentos.

## Introducción

La función `max()` se puede usar de dos maneras:

1. Con un iterable (como una [lista](/builtin/list) o una [tupla](/builtin/tuple)), devuelve el elemento más grande.
2. Con dos o más argumentos, devuelve el más grande de ellos.

### Ejemplos

**Encontrar el máximo en un iterable:**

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

**Encontrar el máximo de varios argumentos:**

```python
print(max(10, 20, 5))
```

```output
20
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

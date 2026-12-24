---
title: 'Función incorporada min() de Python - Hoja de trucos de Python'
description: 'Devuelve el elemento más pequeño en un iterable o el más pequeño de dos o más argumentos.'
---

# Función incorporada min() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#min)**
>
> Devuelve el elemento más pequeño en un iterable o el más pequeño de dos o más argumentos.

## Introducción

La función `min()` es la contraparte de [max()](/builtin/max). Se puede utilizar de dos maneras:

1. Con un iterable (como una [lista](/builtin/list) o una [tupla](/builtin/tuple)), devuelve el elemento más pequeño.
2. Con dos o más argumentos, devuelve el más pequeño de ellos.

### Ejemplos

**Encontrar el mínimo en un iterable:**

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

**Encontrar el mínimo de varios argumentos:**

```python
print(min(10, 20, 5))
```

```output
5
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

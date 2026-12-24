---
title: 'Función incorporada sum() de Python - Hoja de trucos de Python'
description: 'Suma el valor inicial y los elementos de un iterable de izquierda a derecha y devuelve el total. Los elementos del iterable son normalmente números, y no se permite que el valor inicial sea una cadena.'
---

# Función incorporada sum() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#func-sum)**
>
> Suma el valor inicial y los elementos de un iterable de izquierda a derecha y devuelve el total. Normalmente, los elementos del iterable son números, y no se permite que el valor inicial sea una cadena (string).

## Introducción

La función `sum()` calcula la suma de todos los elementos en un iterable (como una lista o una tupla). También puedes proporcionar un valor `start` opcional, que se añade al total.

### Ejemplos

**Suma de una lista de números:**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Suma con un valor inicial:**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprensiones](/cheatsheet/comprehensions)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [Módulo: itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

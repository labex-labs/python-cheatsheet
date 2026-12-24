---
title: 'Función incorporada list() de Python - Hoja de trucos de Python'
description: 'En lugar de ser una función, list es en realidad un tipo de secuencia mutable, como se documenta en Listas y Tipos de Secuencia — list, tuple, range.'
---

# Función incorporada list() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#list)**
>
> En lugar de ser una función, list es en realidad un tipo de secuencia mutable, como se documenta en Listas y Tipos de Secuencia — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Introducción

En Python, `list` no es una función sino un tipo de secuencia mutable incorporada. Esto significa que es una estructura de datos que puede contener una colección ordenada de elementos, y puedes cambiar su contenido. Puedes crear una lista usando corchetes `[]` o el constructor `list()`.

## Ejemplos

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

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprensiones](/cheatsheet/comprehensions)
- [Blog: Comprensiones de Python Paso a Paso](/blog/python-comprehensions-step-by-step)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

---
title: 'Función incorporada tuple() de Python - Hoja de trucos de Python'
description: 'tuple es un tipo de secuencia inmutable, no una función, como se documenta en Tuplas y Tipos de Secuencia — list, tuple, range.'
---

# Función incorporada tuple() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#tuple)**
>
> En lugar de ser una función, tuple es en realidad un tipo de secuencia inmutable, como se documenta en Tuples and Sequence Types — list, tuple, range.

## Introducción

Aunque `tuple` es técnicamente un tipo, se puede usar como una función para crear tuplas. Las tuplas son secuencias inmutables, lo que significa que no se pueden cambiar una vez creadas.

El constructor `tuple()` se puede usar para crear una tupla vacía o para convertir un iterable (como una lista) en una tupla.

### Ejemplos

**Crear una tupla vacía:**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Crear una tupla a partir de una lista:**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: \*args y \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [Blog: \*args y \*\*kwargs Explicados](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

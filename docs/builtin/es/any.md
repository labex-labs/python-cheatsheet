---
title: 'Función incorporada any() de Python - Hoja de trucos de Python'
description: 'Devuelve Verdadero si cualquier elemento del iterable es verdadero. Si el iterable está vacío, devuelve Falso.'
---

# Función incorporada any() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#any)**
>
> Devuelve True si cualquier elemento del iterable es verdadero. Si el iterable está vacío, devuelve False.

## Introducción

La función `any()` en Python es una función incorporada que comprueba si al menos un elemento en un iterable es `True`. Devuelve `True` si cualquier elemento se evalúa como verdadero, y `False` si el iterable está vacío o todos los elementos son falsos. Esto es útil para determinar rápidamente si una condición se cumple por cualquier elemento en una colección.

## Ejemplos

```python
# Todos los valores son falsos
any([0, '', False])

# Contiene un valor verdadero (2)
any([0, 2, False])

# Un iterable vacío se considera False
any([])
```

```output
False
True
False
```

## Enlaces relevantes

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Tipos de datos de Python](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

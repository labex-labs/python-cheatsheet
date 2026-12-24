---
title: 'Función incorporada all() de Python - Hoja de trucos de Python'
description: 'Devuelve Verdadero si todos los elementos del iterable son verdaderos (o si el iterable está vacío).'
---

# Función incorporada all() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#all)**
>
> Devuelve True si todos los elementos del iterable son verdaderos (o si el iterable está vacío).

## Introducción

La función `all()` en Python es una función incorporada que comprueba si todos los elementos de un iterable son `True`. Devuelve `True` si cada elemento se evalúa como verdadero, o si el iterable está vacío. Esto es útil para validar condiciones en una colección de elementos, como comprobar si todos los números en una lista son positivos o si todos los campos requeridos en un formulario están completos.

## Ejemplos

```python
# Todos los valores son truthy
all([1, 2, 3])

# Contiene un valor falsy (0)
all([1, 0, 3])

# Contiene un valor falsy (cadena vacía)
all(['a', '', 'c'])

# Un iterable vacío se considera True
all([])
```

```output
True
False
False
True
```

## Enlaces relevantes

- [Cheat Sheet: Control de Flujo](/cheatsheet/control-flow)
- [Cheat Sheet: Comprensiones](/cheatsheet/comprehensions)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [any()](/builtin/any)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

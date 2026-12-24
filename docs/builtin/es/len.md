---
title: 'Función len() de Python - Hoja de trucos de Python'
description: 'Devuelve la longitud (el número de elementos) de un objeto. El argumento puede ser una secuencia (como cadena, bytes, tupla, lista o rango) o una colección (como diccionario, conjunto o conjunto inmutable).'
---

# Función incorporada len() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#len)**
>
> Devuelve la longitud (el número de elementos) de un objeto. El argumento puede ser una secuencia (como una cadena, bytes, [tupla](/builtin/tuple), [lista](/builtin/list) o [rango](/builtin/range)) o una colección (como un [diccionario](/builtin/dict), [conjunto](/builtin/set) o [conjunto inmutable](/builtin/frozenset)).

## Introducción

La función `len()` en Python es una función incorporada que devuelve el número de elementos (longitud) en un objeto. El objeto puede ser una secuencia (como una cadena, lista, tupla) o una colección (como un diccionario o conjunto).

## Ejemplo

Devolver el número de elementos de un objeto:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Prueba de vaciedad

> **Prueba de vaciedad**
>
> La prueba de vaciedad de cadenas, listas, diccionarios, etc., no debe usar
> `len`, sino preferir la evaluación booleana directa.

```python
a = [1, 2, 3]

# mal
if len(a) > 0:  # se evalúa como True
    print("the list is not empty!")

# bien
if a:  # se evalúa como True
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Diccionarios](/cheatsheet/dictionaries)
- [Cheat Sheet: Conjuntos](/cheatsheet/sets)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

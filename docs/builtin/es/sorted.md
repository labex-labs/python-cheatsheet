---
title: 'Función incorporada sorted() de Python - Hoja de trucos de Python'
description: 'Devuelve una nueva lista ordenada a partir de los elementos del iterable.'
---

# Función incorporada sorted() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#sorted)**
>
> Devuelve una nueva lista ordenada a partir de los elementos de un iterable.

## Introducción

La función `sorted()` devuelve una nueva lista ordenada a partir de los elementos de un iterable. No modifica el iterable original.

También puedes usar el parámetro `reverse` para ordenar en orden descendente.

### Ejemplos

**Ordenando una lista de números:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Ordenando una lista de cadenas (strings):**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**Ordenando en orden inverso:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Enlaces relevantes

- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Diccionarios](/cheatsheet/dictionaries)
- [Cheat Sheet: Funciones (para el argumento key)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

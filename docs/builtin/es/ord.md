---
title: 'Función incorporada ord() de Python - Hoja de trucos de Python'
description: 'Dada una cadena que representa un carácter Unicode, devuelve un entero que representa el punto de código Unicode de ese carácter.'
---

# Función incorporada ord() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#ord)**
>
> Dada una cadena que representa un único carácter Unicode, devuelve un entero que representa el punto de código Unicode de ese carácter.

## Introducción

La función `ord()` es la inversa de [chr()](/builtin/chr). Toma una cadena de un solo carácter y devuelve su punto de código Unicode, que es un entero.

### Ejemplos

```python
# Obtener el punto de código Unicode de un carácter
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## Enlaces relevantes

- [Hoja de trucos: Manipulación de cadenas](/cheatsheet/manipulating-strings)
- [Blog: Tipos de datos de Python](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

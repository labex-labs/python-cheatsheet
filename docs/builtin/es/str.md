---
title: 'Función incorporada str() de Python - Hoja de trucos de Python'
description: 'Devuelve una versión en cadena del objeto. Si no se proporciona el objeto, devuelve una cadena vacía. De lo contrario, el comportamiento de str() depende de si se proporciona la codificación o los errores.'
---

# Función incorporada str() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#func-str)**
>
> Devuelve una versión en cadena de un objeto. Si no se proporciona objeto, devuelve la cadena vacía. De lo contrario, el comportamiento de str() depende de si se proporcionan codificación o errores.

## Introducción

La función `str()` en Python es una función incorporada que devuelve una versión en cadena de un objeto. Si no se proporciona ningún objeto, devuelve una cadena vacía. Es una función versátil para convertir otros tipos de datos a cadenas.

## Ejemplos

```python
# transformar un entero a una cadena
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transformar un flotante a cadena
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# devolver una cadena vacía
str()
```

```output
''
```

## Enlaces relevantes

- [Cheat Sheet: Manipulación de Cadenas](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Formato de Cadenas](/cheatsheet/string-formatting)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

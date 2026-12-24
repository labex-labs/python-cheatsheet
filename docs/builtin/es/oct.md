---
title: 'Función incorporada oct() de Python - Hoja de trucos de Python'
description: 'Convierte un número entero a una cadena octal con el prefijo “0o”. El resultado es una expresión Python válida. Si x no es un objeto int de Python, debe definir un método __index__() que devuelva un entero.'
---

# Función incorporada oct() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#oct)**
>
> Convierte un número entero a una cadena octal con el prefijo “0o”. El resultado es una expresión Python válida. Si x no es un objeto [int](/builtin/int) de Python, debe definir un método __index__() que devuelva un entero.

## Introducción

La función `oct()` convierte un número entero a su representación octal. La cadena resultante tiene el prefijo "0o" para indicar que es un número octal.

### Ejemplos

Aquí hay algunos ejemplos de cómo usar `oct()`:

```python
# Convertir enteros a octal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## Enlaces relevantes

- [Blog: Tipos de datos de Python](/blog/python-data-types)
- [Hoja de trucos: Formato de cadenas](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

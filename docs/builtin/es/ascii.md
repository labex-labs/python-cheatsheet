---
title: 'Función incorporada ascii() de Python - Hoja de trucos de Python'
description: "Al igual que repr(), devuelve una cadena que contiene una representación imprimible de un objeto, pero escapa los caracteres no ASCII en la cadena devuelta por repr() usando escapes \\x, \\u o \\U."
---

# Función incorporada ascii() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#ascii)**
>
> Al igual que `repr()`, devuelve una cadena que contiene una representación imprimible de un objeto, pero escapa los caracteres que no son ASCII en la cadena devuelta por `repr()` usando secuencias de escape `\x`, `\u` o `\U`.

## Introducción

La función `ascii()` en Python es una función incorporada que devuelve una cadena que contiene una representación imprimible de un objeto, similar a `repr()`. Sin embargo, `ascii()` escapa cualquier carácter que no sea ASCII con secuencias de escape `\x`, `\u` o `\U`. Esto es útil para asegurar que una cadena sea segura para ser utilizada en un entorno que solo admite ASCII.

## Ejemplos

```python
# Para un carácter ASCII, es lo mismo que repr()
ascii('A')

# Para un carácter que no es ASCII, se escapa
ascii('ë')

# Como comparación, repr() no lo escaparía
repr('ë')

# También funciona con iterables
ascii(['A', 'ë'])
```

```output
'A'
'\\xeb'
'ë'
['A', '\\xeb']
```

## Enlaces relevantes

- [Cheat Sheet: Manipulación de Cadenas](/cheatsheet/manipulating-strings)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [str()](/builtin/str)
- [bytes()](/builtin/bytes)
- [chr()](/builtin/chr)
- [ord()](/builtin/ord)

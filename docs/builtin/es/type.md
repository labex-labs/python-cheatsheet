---
title: 'Función incorporada type() de Python - Hoja de trucos de Python'
description: 'Con un argumento, devuelve el tipo de un objeto. El valor de retorno es un objeto de tipo y generalmente el mismo objeto que devuelve object.__class__.'
---

# Función incorporada type() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#type)**
>
> Con un argumento, devuelve el tipo de un objeto. El valor de retorno es un objeto de tipo y generalmente el mismo objeto que devuelve object.__class__.

## Introducción

La función `type()` en Python es una función incorporada que devuelve el tipo de un objeto. Es una herramienta fundamental para comprender los tipos de datos con los que está trabajando en Python.

## Ejemplos

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## Enlaces relevantes

- [Tipos de datos de Python](/blog/python-data-types/)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

---
title: 'Función incorporada Python bool() - Hoja de trucos de Python'
description: 'Devuelve un valor booleano, es decir, True o False. x se convierte utilizando el procedimiento estándar de prueba de verdad. Si x es falso u omitido, devuelve False; de lo contrario, devuelve True. La clase bool es una subclase de int. No se puede volver a especializar. Sus únicas instancias son False y True.'
---

# Función incorporada Python bool()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#bool)**
>
> Devuelve un valor booleano, True o False. x se convierte utilizando el procedimiento estándar de prueba de verdad. Si x es falso u omitido, esto devuelve False; de lo contrario, devuelve True. La clase bool es una subclase de int. No se puede especializar más. Sus únicas instancias son False y True.

## Introducción

La función `bool()` en Python es una función incorporada que convierte un valor a un booleano (`True` o `False`). Sigue el procedimiento estándar de prueba de verdad, donde valores como `0`, `None` y colecciones vacías se consideran `False`, mientras que la mayoría de los demás valores son `True`. Esto es fundamental para controlar el flujo de su programa con sentencias condicionales.

## Ejemplos

### Valores Falsos (Falsy Values)

Estos valores se consideran `False`:

```python
bool(False)
bool(None)
bool(0)
bool(0.0)
bool('')      # cadena vacía
bool([])      # lista vacía
bool({})      # diccionario vacío
bool(set())   # conjunto vacío
```

```output
False
False
False
False
False
False
False
False
```

### Valores Verdaderos (Truthy Values)

La mayoría de los demás valores se consideran `True`:

```python
bool(True)
bool(1)
bool(-1)
bool('hello')
bool([1, 2])
bool({'a': 1})
```

```output
True
True
True
True
True
True
```

## Enlaces relevantes

- [Cheat Sheet: Control de Flujo](/cheatsheet/control-flow)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [all()](/builtin/all)
- [any()](/builtin/any)
- [int()](/builtin/int)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [str()](/builtin/str)

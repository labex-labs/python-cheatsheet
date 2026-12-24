---
title: 'Función incorporada frozenset() de Python - Hoja de trucos de Python'
description: 'Devuelve un nuevo objeto frozenset, opcionalmente con elementos tomados de un iterable. frozenset es una clase incorporada. Consulte frozenset y Tipos de conjuntos — set, frozenset para obtener documentación sobre esta clase.'
---

# Función incorporada frozenset() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Devuelve un nuevo objeto frozenset, opcionalmente con elementos tomados de un iterable. [frozenset](/builtin/frozenset) es una clase incorporada. Consulte [frozenset](/builtin/frozenset) y Tipos de conjuntos — [set](/builtin/set), [frozenset](/builtin/frozenset) para obtener documentación sobre esta clase.

## Introducción

La función `frozenset()` en Python es una función incorporada que crea un conjunto inmutable e _hashable_ a partir de un iterable. A diferencia de un `set` normal, un `frozenset` no se puede modificar después de su creación, lo que significa que no se pueden agregar ni eliminar elementos. Esta inmutabilidad lo hace adecuado para su uso como clave de diccionario o como elemento en otro conjunto.

## Ejemplos

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Enlaces relevantes

- [`set()`](/builtin/set)
- [Conjuntos (Sets)](/cheatsheet/sets)
- [Conjuntos de Python: Qué, Por Qué y Cómo](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

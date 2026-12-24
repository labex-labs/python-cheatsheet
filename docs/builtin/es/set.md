---
title: 'Función incorporada set() de Python - Hoja de trucos de Python'
description: 'Devuelve un nuevo objeto conjunto, opcionalmente con elementos tomados de un iterable. set es una clase incorporada. Consulte set y Tipos de conjunto — set, frozenset para obtener documentación sobre esta clase.'
---

# Función incorporada Python set()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#set)**
>
> Devuelve un nuevo objeto set, opcionalmente con elementos tomados de un iterable. set es una clase incorporada. Consulte [set](/cheatsheet/sets) y Tipos de Conjunto — set, frozenset para obtener documentación sobre esta clase.

## Introducción

El constructor `set()` crea un nuevo conjunto. Un conjunto es una colección desordenada de elementos únicos. Puede crear un conjunto vacío o crear un conjunto a partir de un iterable.

### Ejemplos

**Crear un conjunto vacío:**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Crear un conjunto a partir de una lista (se eliminan los duplicados):**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Enlaces relevantes

- [Hoja de trucos: Conjuntos (Sets)](/cheatsheet/sets)
- [Hoja de trucos: Comprensiones](/cheatsheet/comprehensions)
- [Blog: Conjuntos de Python - Qué, Por Qué, Cómo](/blog/python-sets-what-why-how)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

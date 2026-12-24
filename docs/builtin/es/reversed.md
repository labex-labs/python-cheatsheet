---
title: 'Función incorporada reversed() de Python - Hoja de trucos de Python'
description: 'Devuelve un iterador inverso. seq debe ser un objeto que tenga un método __reversed__() o que admita el protocolo de secuencia (el método __len__() y el método __getitem__() con argumentos enteros que comiencen en 0).'
---

# Función incorporada Python reversed()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#reversed)**
>
> Devuelve un iterador inverso. seq debe ser un objeto que tenga un método __reversed__() o que admita el protocolo de secuencia (el método __len__() y el método __getitem__() con argumentos enteros que comienzan en 0).

## Introducción

La función `reversed()` devuelve un iterador inverso. Esto significa que se puede utilizar para recorrer una secuencia (como una [lista](/builtin/list), [tupla](/builtin/tuple) o [cadena](/builtin/str)) en orden inverso. No modifica la secuencia original, sino que proporciona un nuevo iterador que produce elementos de final a principio.

### Ejemplos

Para obtener una lista invertida, puede convertir el iterador a una lista:

```python
my_list = [1, 2, 3, 4, 5]
reversed_list = list(reversed(my_list))
print(reversed_list)
```

```output
[5, 4, 3, 2, 1]
```

También puede iterar sobre él directamente en un bucle `for`:

```python
for char in reversed("hello"):
    print(char)
```

```output
o
l
l
e
h
```

Aquí hay otro ejemplo que demuestra el comportamiento del iterador:

```python
i = reversed([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
3
2
1
```

## Enlaces relevantes

- [Cheat Sheet: Control de Flujo (bucles for)](/cheatsheet/control-flow)
- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [sorted()](/builtin/sorted)
- [len()](/builtin/len)
- [next()](/builtin/next)
- [list()](/builtin/list)
- [iter()](/builtin/iter)

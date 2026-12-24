---
title: 'Función incorporada divmod() de Python - Hoja de trucos de Python'
description: 'Toma dos números (no complejos) como argumentos y devuelve un par de números que consisten en su cociente y resto al usar la división entera. Con tipos de operandos mixtos, se aplican las reglas para los operadores aritméticos binarios.'
---

# Función incorporada divmod() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#divmod)**
>
> Toma dos números (no complejos) como argumentos y devuelve un par de números que consisten en su cociente y resto al usar la división entera. Con tipos de operandos mixtos, se aplican las reglas para los operadores aritméticos binarios.

## Introducción

La función `divmod()` toma dos números como argumentos y devuelve una tupla que contiene el cociente y el resto de su división entera. Es una forma conveniente de obtener ambos resultados en una sola llamada.

### Ejemplos

```python
# Obtener cociente y resto
cociente, resto = divmod(10, 3)
print(cociente)
print(resto)
print(divmod(2, 2))
print(divmod(10, 2))
print(divmod(7, 2))
```

```output
3
1
(1, 0)
(5, 0)
(3, 1)
```

## Enlaces relevantes

- [Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Tipos de Datos de Python](/blog/python-data-types)
- [`int()`](/builtin/int)
- [`float()`](/builtin/float)
- [`tuple()`](/builtin/tuple)

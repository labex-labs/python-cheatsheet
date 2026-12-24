---
title: 'Función incorporada bytearray() de Python - Hoja de trucos de Python'
description: 'Devuelve un nuevo array de bytes. La clase bytearray es una secuencia mutable de enteros en el rango [...]. Tiene la mayoría de los métodos habituales de las secuencias mutables, descritos en Tipos de Secuencias Mutables, así como la mayoría de los métodos que tiene el tipo bytes [...]'
---

# Función incorporada Python bytearray()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#bytearray)**
>
> Devuelve un nuevo array de bytes. La clase bytearray es una secuencia mutable de enteros en el rango [...]. Tiene la mayoría de los métodos habituales de las secuencias mutables, descritos en Tipos de Secuencias Mutables, así como la mayoría de los métodos que tiene el tipo bytes [...].

## Introducción

La función `bytearray()` devuelve un nuevo array de bytes. Este objeto es una secuencia mutable de enteros en el rango 0 <= x < 256. Es esencialmente una versión mutable del objeto `bytes`, lo que significa que puedes cambiar su contenido después de crearlo. Esto es útil para manejar datos binarios que necesitan ser modificados in situ.

## Ejemplos

```python
# Crear un bytearray a partir de una cadena con una codificación específica
ba1 = bytearray("hello", "utf-8")
print(ba1)
```

```output
bytearray(b'hello')
```

```python
# Crear un bytearray a partir de una lista de enteros
ba2 = bytearray([72, 101, 108, 108, 111])
print(ba2)
```

```output
bytearray(b'Hello')
```

```python
# Modificar un bytearray (es mutable)
ba2[0] = 104  # ASCII para 'h'
ba2.append(33)  # ASCII para '!'
print(ba2)
```

```output
bytearray(b'hello!')
```

## Enlaces relevantes

- [Cheat Sheet: Lectura y Escritura de Archivos](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Blog: Tipos de Datos de Python](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [str()](/builtin/str)
- [memoryview()](/builtin/memoryview)
- [open()](/builtin/open)
- [int()](/builtin/int)

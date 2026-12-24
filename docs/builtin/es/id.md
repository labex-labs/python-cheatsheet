---
title: 'Función incorporada id() de Python - Hoja de trucos de Python'
description: "Devuelve la 'identidad' de un objeto. Es un entero garantizado como único y constante para este objeto durante su vida útil. Dos objetos con vidas no superpuestas pueden tener el mismo valor id()."
---

# Función incorporada id() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#id)**
>
> Devuelve la “identidad” de un objeto. Este es un entero que se garantiza que es único y constante para este objeto durante su vida útil. Dos objetos con vidas útiles que no se superponen pueden tener el mismo valor id().

## Introducción

La función `id()` devuelve un entero único que identifica un objeto en la memoria. Se garantiza que esta ID es única durante la vida útil del objeto. Es esencialmente la dirección de memoria del objeto.

### Ejemplos

```python
x = 10
y = 10
z = 20

print(id(x))
print(id(y))  # mismo que id(x) porque Python almacena en caché enteros pequeños
print(id(z))
print(id(1))
print(id('1'))
print(id([1, 2]))
```

```output
4331368528
4331368528
4331368560
4331368496
4331368560
4331368560
```

## Enlaces relevantes

- [hash()](/builtin/hash)
- [object()](/builtin/object)
- [Conceptos básicos de OOP](/cheatsheet/oop-basics)
- [Tipos de Datos](/cheatsheet/basics#tipos-de-datos)
- [type()](/builtin/type)

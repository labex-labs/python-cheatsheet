---
title: 'Función incorporada hasattr() de Python - Hoja de trucos de Python'
description: 'Los argumentos son un objeto y una cadena. El resultado es Verdadero si la cadena es el nombre de uno de los atributos del objeto, Falso si no lo es. (Esto se implementa llamando a getattr(objeto, nombre) y comprobando si lanza un AttributeError o no).'
---

# Función incorporada hasattr() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#hasattr)**
>
> Los argumentos son un objeto y una cadena. El resultado es `True` si la cadena es el nombre de uno de los atributos del objeto, `False` si no lo es. (Esto se implementa llamando a [getattr(object, name)](/builtin/getattr) y viendo si lanza un AttributeError o no).

## Introducción

La función `hasattr()` comprueba si un objeto tiene un atributo dado. Toma el objeto y el nombre del atributo (como una cadena) como argumentos y devuelve `True` si el atributo existe, y `False` en caso contrario.

### Ejemplo

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Enlaces relevantes

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [Conceptos básicos de OOP](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

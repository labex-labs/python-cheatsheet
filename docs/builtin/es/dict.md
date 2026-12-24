---
title: 'Función incorporada dict() de Python - Hoja de trucos de Python'
description: 'Crea un nuevo diccionario. El objeto dict es la clase de diccionario. Consulte dict y Tipos de mapeo — dict para obtener documentación sobre esta clase.'
---

# Función incorporada dict() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Crea un nuevo diccionario. El objeto `dict` es la clase de diccionario.

El constructor `dict()` en Python es una forma versátil de crear diccionarios.

Puedes crear un diccionario vacío, o crear un diccionario a partir de argumentos de palabra clave o a partir de un [iterable](/builtin/iter) de pares clave-valor.

## Ejemplos

**Creando un diccionario vacío:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Creando un diccionario con argumentos de palabra clave:**

```python
# Usando argumentos de palabra clave
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Creando un diccionario a partir de un iterable:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Creando un diccionario vacío:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Enlaces relevantes

- [`iter()`](/builtin/iter)
- [Diccionarios](/cheatsheet/dictionaries)
- [Tipos de Datos](/cheatsheet/basics#tipos-de-datos)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

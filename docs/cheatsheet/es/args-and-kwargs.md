---
title: 'Python Args y Kwargs - Hoja de Trucos de Python'
description: 'Args y kwargs pueden parecer intimidantes, pero son fáciles de entender y otorgan flexibilidad y legibilidad a tus funciones.'
labUrl: 'https://labex.io/es/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Args y Kwargs de Python

> **[args y kwargs de Python Hechos Fáciles](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` y `**kwargs` pueden parecer intimidantes, pero la verdad es que no son tan difíciles de entender y tienen el poder de otorgar a tus funciones mucha flexibilidad.

## Args y Kwargs

`*args` y `**kwargs` te permiten pasar un número indefinido de argumentos y argumentos de palabra clave al llamar a una función.

```python
# Define una función que acepta cualquier número de argumentos posicionales y de palabra clave
def some_function(*args, **kwargs):
    pass

# Llama con cualquier número de argumentos posicionales
some_function(arg1, arg2, arg3)

# Llama con cualquier número de argumentos de palabra clave
some_function(key1=arg1, key2=arg2, key3=arg3)

# Llama con argumentos posicionales y de palabra clave
some_function(arg, key1=arg1)

# O llama sin argumentos en absoluto
some_function()
```

> **Convenciones de Python**
>
> Las palabras `*args` y `**kwargs` son convenciones. No son impuestas por el intérprete, sino consideradas buenas prácticas por la comunidad de Python.

## Args

Puedes acceder a los _argumentos_ a través de la variable `args`:

```python
# *args recopila los argumentos posicionales en una tupla
def some_function(*args):
    print(f'Argumentos pasados: {args} como {type(args)}')

# Pasa múltiples argumentos - serán recopilados en la tupla args
some_function('arg1', 'arg2', 'arg3')
```

```output
Argumentos pasados: ('arg1', 'arg2', 'arg3') como <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
¿En qué tipo de dato recopila los argumentos `*args`?

- [ ] Una lista
- [x] Una tupla
- [ ] Un diccionario
- [ ] Un conjunto

El parámetro `*args` recopila los argumentos posicionales en una tupla. Esto permite que una función acepte cualquier número de argumentos posicionales.
:::

## Kwargs

Las palabras clave se acceden a través de la variable `kwargs`:

```python
# **kwargs recopila los argumentos de palabra clave en un diccionario
def some_function(**kwargs):
    print(f'palabras clave: {kwargs} como {type(kwargs)}')

# Pasa argumentos de palabra clave - serán recopilados en el diccionario kwargs
some_function(key1='arg1', key2='arg2')
```

```output
palabras clave: {'key1': 'arg1', 'key2': 'arg2'} como <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
¿En qué tipo de dato recopila los argumentos `**kwargs`?

- [ ] Una lista
- [ ] Una tupla
- [x] Un diccionario
- [ ] Un conjunto

El parámetro `**kwargs` recopila los argumentos de palabra clave en un diccionario. Esto permite que una función acepte cualquier número de argumentos de palabra clave.
:::

## Desempaquetar argumentos en una llamada

`*` expande un iterable en argumentos posicionales y `**` pasa un diccionario como argumentos por nombre. Asignar dos veces el mismo parámetro provoca un `TypeError`.

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## Enlaces relevantes

- [Funciones](/cheatsheet/functions)
- [Listas y Tuplas](/cheatsheet/lists-and-tuples)
- [Diccionarios de Python](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

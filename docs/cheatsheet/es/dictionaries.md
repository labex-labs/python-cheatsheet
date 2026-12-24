---
title: 'Diccionarios Python - Hoja de Trucos de Python'
description: 'En Python, un diccionario es una colección ordenada por inserción (desde Python 3.7) de pares clave-valor.'
labUrl: 'https://labex.io/es/labs/python-python-dictionaries-633655?course=python-cheatsheet'
---

# Diccionarios de Python

En Python, un diccionario es una colección _ordenada_ (a partir de Python 3.7) de pares de `clave`: `valor`.

> **De la [documentación](https://docs.python.org/3/tutorial/datastructures.html#dictionaries) de Python 3**
>
> Las operaciones principales en un diccionario son almacenar un valor con alguna clave y extraer el valor dada la clave. También es posible eliminar un par clave:valor con `del`.

Ejemplo de Diccionario:

```python
# Diccionario: colección de pares clave-valor
mi_gato = {
    'size': 'fat',          # clave: 'size', valor: 'fat'
    'color': 'gray',         # clave: 'color', valor: 'gray'
    'disposition': 'loud'    # clave: 'disposition', valor: 'loud'
}
```

## Establecer clave, valor usando el operador de subíndice `[]`

```python
# Añadir o actualizar entrada de diccionario usando el operador de subíndice
mi_gato = {
 'size': 'fat',
 'color': 'gray',
 'disposition': 'loud',
}
mi_gato['age_years'] = 2  # Añadir nuevo par clave-valor
print(mi_gato)
```

```output
{'size': 'fat', 'color': 'gray', 'disposition': 'loud', 'age_years': 2}
```

## Obtener valor usando el operador de subíndice `[]`

En caso de que la clave no esté presente en el diccionario, se genera un [`KeyError`](https://docs.python.org/3/library/exceptions.html#KeyError).

```python
mi_gato = {
 'size': 'fat',
 'color': 'gray',
 'disposition': 'loud',
}
print(mi_gato['size'])
```

```output
fat
```

```python
print(mi_gato['eye_color'])
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 'eye_color'
```

## values()

El método `values()` obtiene los **valores** del diccionario:

```python
# Iterar sobre los valores del diccionario usando el método .values()
mascota = {'color': 'red', 'age': 42}
for value in mascota.values():  # Bucle a través de todos los valores
    print(value)
```

```output
red
42
```

## keys()

El método `keys()` obtiene las **claves** del diccionario:

```python
# Iterar sobre las claves del diccionario usando el método .keys()
mascota = {'color': 'red', 'age': 42}
for key in mascota.keys():  # Bucle a través de todas las claves
    print(key)
```

```output
color
age
```

No hay necesidad de usar **.keys()** ya que por defecto se iterará sobre las claves:

```python
# Iterar sobre el diccionario directamente itera sobre las claves (comportamiento por defecto)
mascota = {'color': 'red', 'age': 42}
for key in mascota:  # Equivalente a for key in mascota.keys()
    print(key)
```

```output
color
age
```

## items()

El método `items()` obtiene los **elementos** de un diccionario y los devuelve como una [Tupla](/cheatsheet/lists-and-tuples#el-tipo-de-dato-tuple):

```python
mascota = {'color': 'red', 'age': 42}
for item in mascota.items():
    print(item)
```

```output
('color', 'red')
('age', 42)
```

Usando los métodos `keys()`, `values()` e `items()`, un bucle for puede iterar sobre las claves, los valores o los pares clave-valor en un diccionario, respectivamente.

```python
# Iterar sobre pares clave-valor usando el método .items()
mascota = {'color': 'red', 'age': 42}
for key, value in mascota.items():  # Desempaquetar tupla en clave y valor
    print(f'Key: {key} Value: {value}')
```

```output
Key: color Value: red
Key: age Value: 42
```

## get()

El método `get()` devuelve el valor de un elemento con la clave dada. Si la clave no existe, devuelve `None`:

```python
# Método .get(): recuperar valor de forma segura, devuelve None si la clave no existe
esposa = {'name': 'Rose', 'age': 33}

f'My wife name is {esposa.get("name")}'  # Devuelve 'Rose'
```

```output
'My wife name is Rose'
```

```python
f'She is {esposa.get("age")} years old.'
```

```output
'She is 33 years old.'
```

```python
f'She is deeply in love with {esposa.get("husband")}'
```

```output
'She is deeply in love with None'
```

También puedes cambiar el valor predeterminado `None` por uno de tu elección:

```python
esposa = {'name': 'Rose', 'age': 33}

f'She is deeply in love with {esposa.get("husband", "lover")}'
```

```output
'She is deeply in love with lover'
```

## Añadir elementos con setdefault()

Es posible añadir un elemento a un diccionario de esta manera:

```python
esposa = {'name': 'Rose', 'age': 33}
if 'has_hair' not in esposa:
    esposa['has_hair'] = True
```

Usando el método `setdefault`, podemos hacer el mismo código más corto:

```python
esposa = {'name': 'Rose', 'age': 33}
esposa.setdefault('has_hair', True)
esposa
```

```output
{'name': 'Rose', 'age': 33, 'has_hair': True}
```

## Eliminar Elementos

### pop()

El método `pop()` elimina y devuelve un elemento basado en una clave dada.

```python
esposa = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
esposa.pop('age')
```

```output
33
```

```python
esposa
```

```output
{'name': 'Rose', 'hair': 'brown'}
```

:::quiz cheatsheet-dictionaries-1
¿Qué hace `pop()` cuando se llama en un diccionario?

- [ ] Solo elimina el par clave-valor
- [x] Elimina y devuelve el valor para la clave especificada
- [ ] Solo devuelve el valor sin eliminarlo
- [ ] Elimina todos los elementos del diccionario

El método `pop()` elimina el par clave-valor para la clave especificada y devuelve el valor. Si la clave no existe, genera un `KeyError` (a menos que proporciones un valor predeterminado).
:::

### popitem()

El método `popitem()` elimina el último elemento en un diccionario y lo devuelve.

```python
esposa = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
esposa.popitem()
```

```output
('hair', 'brown')
```

```python
esposa
```

```output
{'name': 'Rose', 'age': 33}
```

### del

El método `del` elimina un elemento basado en una clave dada.

```python
esposa = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
del esposa['age']
esposa
```

```output
{'name': 'Rose', 'hair': 'brown'}
```

### clear()

El método `clear()` elimina todos los elementos de un diccionario.

```python
esposa = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
esposa.clear()
esposa
```

```output
{}
```

## Comprobar claves en un Diccionario

```python
persona = {'name': 'Rose', 'age': 33}

'name' in persona.keys()
```

```output
True
```

```python
'height' in persona.keys()
```

```output
False
```

```python
'skin' in persona # Puedes omitir keys()
```

```output
False
```

## Comprobar valores en un Diccionario

```python
persona = {'name': 'Rose', 'age': 33}

'Rose' in persona.values()
```

```output
True
```

```python
33 in persona.values()
```

```output
True
```

## Impresión Bonita (Pretty Printing)

```python
import pprint

esposa = {'name': 'Rose', 'age': 33, 'has_hair': True, 'hair_color': 'brown', 'height': 1.6, 'eye_color': 'brown'}
pprint.pprint(esposa)
```

```output
{'age': 33,
 'eye_color': 'brown',
 'hair_color': 'brown',
 'has_hair': True,
 'height': 1.6,
 'name': 'Rose'}
```

## Fusionar dos diccionarios

Para Python 3.5+:

Nota: La sintaxis de desempaquetado funciona en Python 3.5+, mientras que el orden mostrado del diccionario está garantizado en Python 3.7+.

```python
dict_a = {'a': 1, 'b': 2}
dict_b = {'b': 3, 'c': 4}
dict_c = {**dict_b, **dict_a}
dict_c
```

```output
{'b': 2, 'c': 4, 'a': 1}
```

:::quiz cheatsheet-dictionaries-2
Al fusionar dos diccionarios usando `{**dict_b, **dict_a}`, ¿qué sucede si ambos diccionarios tienen la misma clave?

- [ ] El valor de `dict_b` sobrescribe el valor de `dict_a`
- [x] El valor de `dict_a` sobrescribe el valor de `dict_b`
- [ ] Ambos valores se mantienen en una lista
- [ ] Se genera un error

Al fusionar diccionarios con el operador de desempaquetado `**`, si ambos diccionarios tienen la misma clave, el valor del diccionario que aparece más tarde (en este caso `dict_a`) sobrescribe el valor del diccionario anterior.
:::

## Enlaces relevantes

- [Entrada de Blog Tipos de Datos de Python](/blog/python-data-types)
- [Python \*args y \*\*kwargs Hechos Fáciles](/blog/python-easy-args-kwargs)
- [Comprensiones](/cheatsheet/comprehensions)
- [Args y Kwargs](/cheatsheet/args-and-kwargs)
- [Comprensiones de Python Paso a Paso](/blog/python-comprehensions-step-by-step)
- [dict()](/builtin/dict)
- [len()](/builtin/len)
- [iter()](/builtin/iter)
- [zip()](/builtin/zip)

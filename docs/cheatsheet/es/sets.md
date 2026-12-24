---
title: 'Conjuntos de Python - Hoja de Trucos de Python'
description: 'Python incluye varios tipos de datos integrados para ayudarnos a organizar nuestra información. Estas estructuras incluyen listas, diccionarios, tuplas y conjuntos.'
labUrl: 'https://labex.io/es/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Conjuntos de Python

Python viene equipado con varios tipos de datos incorporados para ayudarnos a organizar nuestros datos. Estas estructuras incluyen listas, diccionarios, tuplas y **conjuntos** (sets).

> **De la [documentación](https://docs.python.org/3/tutorial/datastructures.html#sets) de Python 3**
>
> Un conjunto es una colección desordenada sin elementos duplicados. Los usos básicos incluyen la prueba de pertenencia y la eliminación de entradas duplicadas.

## Inicialización de un conjunto

Hay dos formas de crear conjuntos: usando llaves `{}` y la función incorporada `set()`

> **Conjuntos Vacíos**
>
> Al crear un conjunto, asegúrese de no usar llaves vacías `{}` o, en su lugar, obtendrá un diccionario vacío.

```python
# Crear conjunto usando llaves o la función set()
s = {1, 2, 3}  # Usando llaves
s = set([1, 2, 3])  # Usando el constructor set()

# Advertencia: {} vacío crea un diccionario, no un conjunto
s = {}  # esto creará un diccionario en lugar de un conjunto
type(s)  # Devuelve <class 'dict'>
```

```output
<class 'dict'>
```

## Colecciones desordenadas de elementos únicos

Un conjunto elimina automáticamente todos los valores duplicados.

```python
# Los conjuntos eliminan automáticamente los duplicados
s = {1, 2, 3, 2, 3, 4}  # Se eliminan los duplicados
s  # Devuelve {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
¿Qué sucede cuando crea un conjunto con valores duplicados?

- [x] Los duplicados se eliminan automáticamente
- [ ] Se genera un error
- [ ] El conjunto conserva todos los duplicados
- [ ] Solo se conserva la primera ocurrencia

Los conjuntos eliminan automáticamente los valores duplicados. Un conjunto es una colección desordenada sin elementos duplicados.
:::

Y como tipo de dato desordenado, no se puede indexar.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add y update

Usando el método `add()` podemos agregar un solo elemento al conjunto.

```python
# Método add(): agregar un solo elemento al conjunto
s = {1, 2, 3}
s.add(4)  # Agregar elemento 4
s
```

```output
{1, 2, 3, 4}
```

Y con `update()`, múltiples elementos:

```python
# Método update(): agregar múltiples elementos de un iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Agregar múltiples elementos (duplicados ignorados)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove y discard

Ambos métodos eliminarán un elemento del conjunto, pero `remove()` generará un `key error` si el valor no existe.

```python
# Método remove(): eliminar elemento, genera KeyError si no se encuentra
s = {1, 2, 3}
s.remove(3)  # Eliminar elemento 3
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` no generará ningún error.

```python
# Método discard(): eliminar elemento, sin error si no se encuentra
s = {1, 2, 3}
s.discard(3)  # Eliminar elemento 3 (seguro, sin error si falta)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
¿Cuál es la diferencia entre los métodos `remove()` y `discard()` para conjuntos?

- [ ] `remove()` elimina un elemento, `discard()` elimina todos
- [ ] No hay diferencia
- [x] `remove()` genera un error si el elemento no existe, `discard()` no lo hace
- [ ] `remove()` es más rápido

Ambos métodos eliminan un elemento de un conjunto, pero `remove()` genera un `KeyError` si el elemento no existe, mientras que `discard()` no hace nada si el elemento falta.
:::

## set union

`union()` o `|` crearán un nuevo conjunto con todos los elementos de los conjuntos proporcionados.

```python
# union(): combinar todos los elementos de múltiples conjuntos (sin duplicados)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # o 's1 | s2' - devuelve {1, 2, 3, 4, 5}
```

```output
{1, 2, 3, 4, 5}
```

## set intersection

`intersection()` o `&` devolverán un conjunto con solo los elementos que son comunes a todos ellos.

```python
# intersection(): devolver elementos comunes a todos los conjuntos
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # o 's1 & s2 & s3' - devuelve {3}
```

```output
{3}
```

:::quiz cheatsheet-sets-3
¿Qué devuelve `intersection()` para los conjuntos?

- [ ] Todos los elementos de todos los conjuntos
- [x] Solo los elementos que son comunes a todos los conjuntos
- [ ] Elementos en el primer conjunto pero no en los otros
- [ ] Elementos en cualquiera de los conjuntos pero no en ambos

El método `intersection()` devuelve un conjunto que contiene solo los elementos que están presentes en todos los conjuntos que se comparan.
:::

## set difference

`difference()` o `-` devolverán solo los elementos que son únicos para el primer conjunto (conjunto invocado).

```python
# difference(): devolver elementos en el primer conjunto pero no en otros
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # o 's1 - s2' - devuelve {1}
```

```output
{1}
```

```python
s2.difference(s1) # o 's2 - s1'
```

```output
{4}
```

## set symmetric_difference

`symmetric_difference()` o `^` devolverán todos los elementos que no son comunes entre ellos.

```python
# symmetric_difference(): devolver elementos en cualquiera de los conjuntos, pero no en ambos
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # o 's1 ^ s2' - devuelve {1, 4}
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
¿Qué devuelve `symmetric_difference()` para dos conjuntos?

- [ ] Todos los elementos de ambos conjuntos
- [ ] Solo los elementos comunes a ambos conjuntos
- [ ] Elementos en el primer conjunto pero no en el segundo
- [x] Elementos en cualquiera de los conjuntos, pero no en ambos

El método `symmetric_difference()` devuelve un conjunto que contiene elementos que están en cualquiera de los conjuntos, pero no en ambos conjuntos.
:::

## Comprobar la pertenencia varias veces

Crea el conjunto de búsqueda una sola vez. Filtra la lista original para conservar el orden y los valores repetidos.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Enlaces relevantes

- [Tipos de Datos](/cheatsheet/basics#tipos-de-datos)
- [Diccionarios de Python](/cheatsheet/dictionaries)
- [Listas y Tuplas de Python](/cheatsheet/lists-and-tuples)

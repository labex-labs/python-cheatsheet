---
title: 'Comprensiones de Python - Hoja de Trucos de Python'
description: 'Las comprensiones de listas ofrecen una forma concisa de crear listas'
labUrl: 'https://labex.io/es/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Comprensiones de Python

Las Comprensiones de Listas son un tipo especial de sintaxis que nos permite crear listas a partir de otras listas, y son increíblemente útiles cuando se trabaja con números y con uno o dos niveles de bucles for anidados.

> **Del tutorial de Python 3 [aquí](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> Las comprensiones de listas proporcionan una forma concisa de crear listas. [...] o para crear una subsecuencia de aquellos elementos que satisfacen una cierta condición.

## De un bucle a una lista por comprensión

Lee las cláusulas `for` en el orden de los bucles. Filtra cada fila antes de convertirla. El `if` final descarta elementos y el `if ... else` inicial elige un valor.

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

Para sumar, pasa un generador a `sum` y evita crear una lista intermedia.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## Comprensión de listas

Así es como creamos una nueva lista a partir de una colección existente con un Bucle For:

```python
# Enfoque tradicional: crear lista usando un bucle for
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

Y así es como hacemos lo mismo con una Comprensión de Listas:

```python
# Comprensión de listas: forma concisa de crear una nueva lista
# Sintaxis: [expresión for elemento in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # Crear lista con todos los nombres
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
¿Cuál es la sintaxis básica de una comprensión de listas?

- [x] `[expresión for elemento in iterable]`
- [ ] `(expresión for elemento in iterable)`
- [ ] `{expresión for elemento in iterable}`
- [ ] `expresión for elemento in iterable`

Las comprensiones de listas usan corchetes `[]` con la sintaxis `[expresión for elemento in iterable]`. Esto crea una nueva lista aplicando la expresión a cada elemento.
:::

Podemos hacer lo mismo con números:

```python
# Comprensión de lista anidada: crear tuplas a partir de dos rangos
# Equivalente a bucles for anidados
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## Añadir condicionales

Si queremos que `new_list` contenga solo los nombres que comienzan con C, con un bucle for, lo haríamos así:

```python
# Enfoque tradicional: filtrar con condición if
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # Filtrar nombres que comienzan con 'C'
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

En una Comprensión de Listas, añadimos la sentencia `if` al final:

```python
# Comprensión de listas con condición: filtrar elementos
# Sintaxis: [expresión for elemento in iterable if condición]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
¿Dónde va la condición `if` en una comprensión de listas?

- [ ] Antes de la palabra clave `for`
- [x] Después de la cláusula `for`
- [ ] Dentro de la expresión
- [ ] Antes de los corchetes

En una comprensión de listas, la condición `if` viene después de la cláusula `for`: `[expresión for elemento in iterable if condición]`. Esto filtra elementos basándose en la condición.
:::

Para usar una sentencia `if-else` en una Comprensión de Listas:

```python
# Comprensión de listas con if-else: expresión condicional
# Sintaxis: [expresión_si_verdadero if condición else expresión_si_falso for elemento in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # Duplicar números pares
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **Comprensiones de conjuntos y diccionarios**
>
> Los conceptos básicos de las comprensiones de `list` también se aplican a los **conjuntos** y **diccionarios**.

## Comprensión de conjuntos

```python
# Comprensión de conjuntos: crear un conjunto usando sintaxis de comprensión
# Sintaxis: {expresión for elemento in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # Convertir todas las cadenas a mayúsculas
```

```output
{"ABC", "DEF"}
```

## Comprensión de diccionarios

```python
# Comprensión de diccionarios: intercambiar claves y valores
# Sintaxis: {expresión_clave: expresión_valor for elemento in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # Invertir pares clave-valor
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
¿Qué sintaxis se utiliza para las comprensiones de diccionarios?

- [ ] `[clave: valor for elemento in iterable]`
- [ ] `(clave: valor for elemento in iterable)`
- [x] `{expresión_clave: expresión_valor for elemento in iterable}`
- [ ] `{clave, valor for elemento in iterable}`

Las comprensiones de diccionarios usan llaves `{}` con la sintaxis `{expresión_clave: expresión_valor for elemento in iterable}`, similar a las comprensiones de listas pero con pares clave-valor.
:::

Se puede generar una comprensión de listas a partir de un diccionario:

```python
# Comprensión de listas a partir de un diccionario: crear cadenas formateadas
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # Formatear como "CLAVE:valor"
```

```output
['NAME:Pooka', 'AGE:5']
```

## Enlaces relevantes

- [Listas y Tuplas de Python](/cheatsheet/lists-and-tuples)
- [Conjuntos de Python](/cheatsheet/sets)
- [Diccionarios de Python](/cheatsheet/dictionaries)
- [Tipos de Datos](/cheatsheet/basics#tipos-de-datos)

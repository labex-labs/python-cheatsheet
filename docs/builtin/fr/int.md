---
title: 'Fonction intégrée Python int() - Aide-mémoire Python'
description: "Retourne un objet entier construit à partir d'un nombre ou d'une chaîne x, ou retourne 0 si aucun argument n'est fourni."
---

# Fonction intégrée Python int()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/functions.html#int)**
>
> Retourne un objet entier construit à partir d'un nombre ou d'une chaîne x, ou retourne 0 si aucun argument n'est donné.

## Introduction

La fonction `int()` en Python est une fonction intégrée qui vous permet de convertir une valeur en un entier. Elle peut prendre une chaîne de caractères ou un nombre comme argument et retournera l'équivalent entier. Ceci est particulièrement utile lorsque vous avez besoin d'effectuer des opérations mathématiques qui nécessitent des nombres entiers ou lorsque vous devez vous assurer qu'une valeur est du type entier.

## Exemples

```python
# transformer une chaîne en entier
from_integer = int('29')
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'int'>
```

```python
# transformer un float en entier
from_float = int(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3
<class 'int'>
```

```python
# retourner 0 si aucun argument n'est donné
int()
```

```output
0
```

## Liens pertinents

- [float()](/builtin/float)
- [str()](/builtin/str)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [bin()](/builtin/bin)
- [Types de Données](/cheatsheet/basics#types-de-donnees)
- [bool()](/builtin/bool)
- [complex()](/builtin/complex)

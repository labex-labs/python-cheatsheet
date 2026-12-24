---
title: 'Fonction intégrée any() de Python - Aide-mémoire Python'
description: "Retourne True si au moins un élément de l'itérable est vrai. Retourne False si l'itérable est vide."
---

# Fonction intégrée any() de Python

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#any)**
>
> Retourne True si au moins un élément de l'itérable est vrai. Si l'itérable est vide, retourne False.

## Introduction

La fonction `any()` en Python est une fonction intégrée qui vérifie si au moins un élément dans un itérable est `True`. Elle retourne `True` si n'importe quel élément est évalué comme vrai, et `False` si l'itérable est vide ou si tous les éléments sont faux. Ceci est utile pour déterminer rapidement si une condition est satisfaite par n'importe quel élément d'une collection.

## Examples

```python
# All values are falsy
any([0, '', False])

# Contains one truthy value (2)
any([0, 2, False])

# An empty iterable is considered False
any([])
```

```output
False
True
False
```

## Relevant links

- [Cheat Sheet : Flux de contrôle](/cheatsheet/control-flow)
- [Cheat Sheet : Compréhensions](/cheatsheet/comprehensions)
- [Blog : Types de données Python](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

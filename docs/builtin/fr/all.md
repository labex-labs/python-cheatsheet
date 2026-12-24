---
title: 'Fonction intégrée Python all() - Aide-mémoire Python'
description: "Retourne True si tous les éléments de l'itérable sont vrais (ou si l'itérable est vide)."
---

# Fonction intégrée Python all()

> **Provenant de la [documentation Python 3](https://docs.python.org/3/library/functions.html#all)**
>
> Retourne True si tous les éléments de l'itérable sont vrais (ou si l'itérable est vide).

## Introduction

La fonction `all()` en Python est une fonction intégrée qui vérifie si tous les éléments d'un itérable sont `True`. Elle retourne `True` si chaque élément est évalué comme vrai, ou si l'itérable est vide. Ceci est utile pour valider des conditions à travers une collection d'éléments, comme vérifier si tous les nombres d'une liste sont positifs ou si tous les champs requis d'un formulaire sont remplis.

## Examples

```python
# All values are truthy
all([1, 2, 3])

# Contains a falsy value (0)
all([1, 0, 3])

# Contains a falsy value (empty string)
all(['a', '', 'c'])

# An empty iterable is considered True
all([])
```

```output
True
False
False
True
```

## Relevant links

- [Cheat Sheet : Flux de contrôle](/cheatsheet/control-flow)
- [Cheat Sheet : Compréhensions](/cheatsheet/comprehensions)
- [Blog : Types de données Python](/blog/python-data-types)
- [any()](/builtin/any)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

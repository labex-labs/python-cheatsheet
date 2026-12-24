---
title: 'Fonction intégrée Python bool() - Aide-mémoire Python'
description: 'Retourne une valeur booléenne (True ou False). x est converti selon la procédure standard de test de vérité. Si x est faux ou omis, retourne False ; sinon, retourne True. La classe bool est une sous-classe de int et ne peut être davantage sous-classée. Ses seules instances sont False et True.'
---

# Fonction intégrée Python bool()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#bool)**
>
> Retourne une valeur booléenne, True ou False. x est converti en utilisant la procédure standard de test de vérité. Si x est faux ou omis, ceci retourne False ; sinon, ceci retourne True. La classe bool est une sous-classe de int. Elle ne peut pas être davantage sous-classée. Ses seules instances sont False et True.

## Introduction

La fonction `bool()` en Python est une fonction intégrée qui convertit une valeur en un booléen (`True` ou `False`). Elle suit la procédure standard de test de vérité, où les valeurs comme `0`, `None` et les collections vides sont considérées comme `False`, tandis que la plupart des autres valeurs sont `True`. Ceci est fondamental pour contrôler le flux de votre programme avec des instructions conditionnelles.

## Exemples

### Valeurs Fausse (Falsy Values)

Ces valeurs sont considérées comme `False` :

```python
bool(False)
bool(None)
bool(0)
bool(0.0)
bool('')      # chaîne vide
bool([])      # liste vide
bool({})      # dictionnaire vide
bool(set())   # ensemble vide
```

```output
False
False
False
False
False
False
False
False
```

### Valeurs Vraie (Truthy Values)

La plupart des autres valeurs sont considérées comme `True` :

```python
bool(True)
bool(1)
bool(-1)
bool('hello')
bool([1, 2])
bool({'a': 1})
```

```output
True
True
True
True
True
True
```

## Liens pertinents

- [Cheat Sheet : Flux de contrôle](/cheatsheet/control-flow)
- [Blog : Types de données Python](/blog/python-data-types)
- [all()](/builtin/all)
- [any()](/builtin/any)
- [int()](/builtin/int)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [str()](/builtin/str)

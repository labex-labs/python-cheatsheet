---
title: 'Fonction intégrée len() en Python - Aide-mémoire Python'
description: "Retourne la longueur (le nombre d'éléments) d'un objet. L'argument peut être une séquence (chaîne, octets, tuple, liste, plage) ou une collection (dictionnaire, ensemble, ensemble figé)."
---

# Fonction intégrée Python len()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/functions.html#len)**
>
> Retourne la longueur (le nombre d'éléments) d'un objet. L'argument peut être une séquence (telle qu'une chaîne de caractères, des octets, un [tuple](/builtin/tuple), une [liste](/builtin/list) ou une [plage](/builtin/range)) ou une collection (telle qu'un [dictionnaire](/builtin/dict), un [ensemble](/builtin/set) ou un [ensemble figé](/builtin/frozenset)).

## Introduction

La fonction `len()` en Python est une fonction intégrée qui retourne le nombre d'éléments (la longueur) d'un objet. L'objet peut être une séquence (comme une chaîne de caractères, une liste, un tuple) ou une collection (comme un dictionnaire ou un ensemble).

## Example

Retourne le nombre d'éléments d'un objet :

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Test d'inégalité (d'être vide)

> **Test d'inégalité**
>
> Le test d'inégalité des chaînes de caractères, des listes, des dictionnaires, etc. (pour vérifier si elles sont vides) ne devrait pas utiliser
> `len`, mais préférer l'évaluation booléenne directe.

```python
a = [1, 2, 3]

# mauvais
if len(a) > 0:  # évalue à True
    print("la liste n'est pas vide!")

# bon
if a:  # évalue à True
    print("la liste n'est pas vide!")
```

```output
la liste n'est pas vide!
la liste n'est pas vide!
```

## Liens pertinents

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet : Dictionnaires](/cheatsheet/dictionaries)
- [Cheat Sheet : Ensembles](/cheatsheet/sets)
- [Blog : Types de données Python](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

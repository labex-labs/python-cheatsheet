---
title: 'Fonction intégrée list() en Python - Fiche mémo Python'
description: "Plutôt qu'une fonction, list est en réalité un type de séquence mutable, comme documenté dans Listes et types de séquences — list, tuple, range."
---

# La fonction intégrée Python list()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#list)**
>
> Plutôt que d'être une fonction, list est en fait un type de séquence mutable, comme documenté dans Listes et types de séquences — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Introduction

En Python, `list` n'est pas une fonction mais un type de séquence mutable intégré. Cela signifie que c'est une structure de données qui peut contenir une collection ordonnée d'éléments, et vous pouvez modifier son contenu. Vous pouvez créer une liste en utilisant des crochets `[]` ou le constructeur `list()`.

## Examples

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Relevant links

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet : Compréhensions](/cheatsheet/comprehensions)
- [Blog : Compréhensions Python Étape par Étape](/blog/python-comprehensions-step-by-step)
- [Blog : Types de Données Python](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

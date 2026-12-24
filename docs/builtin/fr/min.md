---
title: 'Fonction intégrée Python min() - Fiche mémo Python'
description: "Retourne l'élément le plus petit dans un itérable ou le plus petit de deux arguments ou plus."
---

# Fonction intégrée Python min()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#min)**
>
> Retourne l'élément le plus petit dans un itérable ou le plus petit de deux arguments ou plus.

## Introduction

La fonction `min()` est le pendant de [max()](/builtin/max). Elle peut être utilisée de deux manières :

1. Avec un itérable (comme une [liste](/builtin/list) ou un [tuple](/builtin/tuple)), elle retourne l'élément le plus petit.
2. Avec deux arguments ou plus, elle retourne le plus petit d'entre eux.

### Exemples

**Trouver le minimum dans un itérable :**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**Trouver le minimum de plusieurs arguments :**

```python
print(min(10, 20, 5))
```

```output
5
```

## Liens pertinents

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

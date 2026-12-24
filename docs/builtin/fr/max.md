---
title: 'Fonction intégrée Python max() - Aide-mémoire Python'
description: "Retourne l'élément le plus grand dans un itérable ou le plus grand de deux arguments ou plus."
---

# Fonction intégrée Python max()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#max)**
>
> Retourne l'élément le plus grand dans un itérable ou le plus grand de deux arguments ou plus.

## Introduction

La fonction `max()` peut être utilisée de deux manières :

1. Avec un itérable (comme une [liste](/builtin/list) ou un [tuple](/builtin/tuple)), elle retourne l'élément le plus grand.
2. Avec deux arguments ou plus, elle retourne le plus grand d'entre eux.

### Exemples

**Trouver le maximum dans un itérable :**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**Trouver le maximum de plusieurs arguments :**

```python
print(max(10, 20, 5))
```

```output
20
```

## Liens pertinents

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

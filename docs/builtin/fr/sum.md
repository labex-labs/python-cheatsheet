---
title: 'Fonction intégrée sum() de Python - Aide-mémoire Python'
description: "Additionne la valeur de départ et les éléments d'un itérable de gauche à droite et retourne le total. Les éléments de l'itérable sont normalement des nombres, et la valeur de départ ne peut pas être une chaîne de caractères."
---

# Fonction intégrée Python sum()

> **Extrait de la [documentation Python 3](https://docs.python.org/3/library/functions.html#func-sum)**
>
> La somme commence par la valeur de départ et les éléments d'un itérable de gauche à droite et retourne le total. Les éléments de l'itérable sont normalement des nombres, et la valeur de départ ne peut pas être une chaîne de caractères.

## Introduction

La fonction `sum()` calcule la somme de tous les éléments d'un itérable (comme une liste ou un tuple). Vous pouvez également fournir une valeur `start` optionnelle, qui est ajoutée au total.

### Exemples

**Somme d'une liste de nombres :**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Somme avec une valeur de départ :**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Liens pertinents

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet : Compréhensions](/cheatsheet/comprehensions)
- [Blog : Types de données Python](/blog/python-data-types)
- [Module : itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

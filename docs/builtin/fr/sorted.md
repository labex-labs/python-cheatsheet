---
title: 'Fonction intégrée sorted() de Python - Aide-mémoire Python'
description: "Retourne une nouvelle liste triée à partir des éléments de l'itérable."
---

# Fonction intégrée Python sorted()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/functions.html#sorted)**
>
> Retourne une nouvelle liste triée à partir des éléments d'un itérable.

## Introduction

La fonction `sorted()` retourne une nouvelle liste triée à partir des éléments d'un itérable. Elle ne modifie pas l'itérable d'origine.

Vous pouvez également utiliser le paramètre `reverse` pour trier dans l'ordre décroissant.

### Exemples

**Tri d'une liste de nombres :**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Tri d'une liste de chaînes de caractères :**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**Tri en ordre inverse :**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Liens pertinents

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet : Dictionnaires](/cheatsheet/dictionaries)
- [Cheat Sheet : Fonctions (pour l'argument key)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

---
title: 'Fonction intégrée Python set() - Aide-mémoire Python'
description: "Retourne un nouvel objet set, éventuellement avec des éléments tirés d'un itérable. set est une classe intégrée. Consultez set et Types d'ensembles — set, frozenset pour la documentation sur cette classe."
---

# Fonction intégrée Python set()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#set)**
>
> Retourne un nouvel objet set, éventuellement avec des éléments tirés d'un itérable. set est une classe intégrée. Consultez [set](/cheatsheet/sets) et Set Types — set, frozenset pour la documentation concernant cette classe.

## Introduction

Le constructeur `set()` crée un nouvel ensemble (set). Un ensemble est une collection non ordonnée d'éléments uniques. Vous pouvez créer un ensemble vide ou créer un ensemble à partir d'un itérable.

### Examples

**Créer un ensemble vide :**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Créer un ensemble à partir d'une liste (les doublons sont supprimés) :**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Liens pertinents

- [Cheat Sheet : Ensembles (Sets)](/cheatsheet/sets)
- [Cheat Sheet : Compréhensions](/cheatsheet/comprehensions)
- [Blog : Python Sets - Quoi, Pourquoi, Comment](/blog/python-sets-what-why-how)
- [Blog : Types de données Python](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

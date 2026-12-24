---
title: 'Fonction intégrée tuple() en Python - Aide-mémoire Python'
description: "Plutôt qu'une fonction, tuple est en réalité un type de séquence immuable, comme documenté dans Tuples et types de séquences — list, tuple, range."
---

# La fonction intégrée Python tuple()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#tuple)**
>
> Plutôt que d'être une fonction, tuple est en fait un type de séquence immuable, comme documenté dans Tuples and Sequence Types — list, tuple, range.

## Introduction

Bien que `tuple` soit techniquement un type, il peut être utilisé comme une fonction pour créer des tuples. Les tuples sont des séquences immuables, ce qui signifie qu'elles ne peuvent pas être modifiées après leur création.

Le constructeur `tuple()` peut être utilisé pour créer un tuple vide ou pour convertir un itérable (comme une liste) en un tuple.

### Examples

**Créer un tuple vide :**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Créer un tuple à partir d'une liste :**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Relevant links

- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet : \*args et \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog : Types de données Python](/blog/python-data-types)
- [Blog : \*args et \*\*kwargs expliqués](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

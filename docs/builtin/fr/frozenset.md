---
title: 'Fonction intégrée Python frozenset() - Aide-mémoire Python'
description: "Retourne un nouvel objet frozenset, éventuellement avec des éléments tirés d'un itérable. frozenset est une classe intégrée. Consultez frozenset et Types d'ensembles — set, frozenset pour la documentation sur cette classe."
---

# La fonction intégrée Python frozenset()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Retourne un nouvel objet frozenset, éventuellement avec des éléments tirés d'un itérable. [frozenset](/builtin/frozenset) est une classe intégrée. Consultez [frozenset](/builtin/frozenset) et Set Types — [set](/builtin/set), [frozenset](/builtin/frozenset) pour la documentation concernant cette classe.

## Introduction

La fonction `frozenset()` en Python est une fonction intégrée qui crée un ensemble immuable et hachable à partir d'un itérable. Contrairement à un `set` régulier, un `frozenset` ne peut pas être modifié après sa création, ce qui signifie que vous ne pouvez pas ajouter ou supprimer d'éléments. Cette immuabilité le rend approprié pour être utilisé comme clé de dictionnaire ou comme élément dans un autre ensemble.

## Examples

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Relevant links

- [`set()`](/builtin/set)
- [Sets](/cheatsheet/sets)
- [Python Sets: What, Why, and How](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

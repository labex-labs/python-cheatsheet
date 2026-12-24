---
title: 'Fonction intégrée ord() de Python - Aide-mémoire Python'
description: 'Étant donné une chaîne représentant un caractère Unicode, retourne un entier représentant le point de code Unicode de ce caractère.'
---

# Fonction intégrée Python ord()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#ord)**
>
> Étant donné une chaîne représentant un seul caractère Unicode, retourne un entier représentant le point de code Unicode de ce caractère.

## Introduction

La fonction `ord()` est l'inverse de [chr()](/builtin/chr). Elle prend une chaîne d'un seul caractère et retourne son point de code Unicode, qui est un entier.

### Exemples

```python
# Obtenir le point de code Unicode d'un caractère
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## Liens pertinents

- [Cheat Sheet : Manipulation des chaînes](/cheatsheet/manipulating-strings)
- [Blog : Types de données Python](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

---
title: 'Fonction intégrée ascii() de Python - Aide-mémoire Python'
description: "Comme repr(), retourne une chaîne contenant une représentation imprimable d'un objet, mais échappe les caractères non-ASCII dans la chaîne retournée par repr() en utilisant les échappements \\x, \\u, ou \\U."
---

# Fonction intégrée Python ascii()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#ascii)**
>
> Comme `repr()`, retourne une chaîne contenant une représentation imprimable d'un objet, mais échappe les caractères non-ASCII dans la chaîne retournée par `repr()` en utilisant les séquences d'échappement `\x`, `\u`, ou `\U`.

## Introduction

La fonction `ascii()` en Python est une fonction intégrée qui retourne une chaîne contenant une représentation imprimable d'un objet, similaire à `repr()`. Cependant, `ascii()` échappe tous les caractères non-ASCII avec des séquences d'échappement `\x`, `\u`, ou `\U`. Ceci est utile pour s'assurer qu'une chaîne est sûre à utiliser dans un environnement exclusivement ASCII.

## Exemples

```python
# Pour un caractère ASCII, c'est la même chose que repr()
ascii('A')

# Pour un caractère non-ASCII, il est échappé
ascii('ë')

# À titre de comparaison, repr() ne l'échapperait pas
repr('ë')

# Fonctionne aussi sur les itérables
ascii(['A', 'ë'])
```

```output
'A'
'\\xeb'
'ë'
['A', '\\xeb']
```

## Liens pertinents

- [Cheat Sheet : Manipulation des chaînes](/cheatsheet/manipulating-strings)
- [Blog : Types de données Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [str()](/builtin/str)
- [bytes()](/builtin/bytes)
- [chr()](/builtin/chr)
- [ord()](/builtin/ord)

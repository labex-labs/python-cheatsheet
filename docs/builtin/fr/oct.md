---
title: 'Fonction intégrée oct() de Python - Aide-mémoire Python'
description: "Convertit un nombre entier en une chaîne octale préfixée par « 0o ». Le résultat est une expression Python valide. Si x n'est pas un objet int Python, il doit définir une méthode __index__() qui retourne un entier."
---

# Fonction intégrée Python oct()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#oct)**
>
> Convertit un nombre entier en une chaîne octale préfixée par « 0o ». Le résultat est une expression Python valide. Si x n'est pas un objet [int](/builtin/int) Python, il doit définir une méthode __index__() qui retourne un entier.

## Introduction

La fonction `oct()` convertit un entier en sa représentation octale. La chaîne résultante est préfixée par "0o" pour indiquer qu'il s'agit d'un nombre octal.

### Exemples

Voici quelques exemples d'utilisation de `oct()` :

```python
# Convert integers to octal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## Liens pertinents

- [Blog : Types de données Python](/blog/python-data-types)
- [Cheat Sheet : Formatage de chaînes](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

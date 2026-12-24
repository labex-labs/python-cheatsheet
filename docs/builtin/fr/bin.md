---
title: 'Fonction intégrée bin() de Python - Fiche mémo Python'
description: "Convertit un nombre entier en une chaîne binaire préfixée par « 0b ». Le résultat est une expression Python valide. Si x n'est pas un objet int Python, il doit définir une méthode __index__() qui retourne un entier."
---

# Fonction intégrée Python bin()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#bin)**
>
> Convertit un nombre entier en une chaîne binaire préfixée par « 0b ». Le résultat est une expression Python valide. Si x n'est pas un objet Python int, il doit définir une méthode `__index__()` qui retourne un entier.

## Introduction

La fonction `bin()` convertit un entier en sa représentation binaire. La chaîne résultante est préfixée par "0b" pour indiquer qu'il s'agit d'un nombre binaire.

### Exemples

Voici quelques exemples d'utilisation de `bin()` :

```python
# Convert integers to binary
print(bin(2))
print(bin(7))
print(bin(1))
print(bin(10))
print(bin(100))
print(bin(1000))
```

```output
0b10
0b111
0b1
0b1010
0b1100100
0b1111101000
```

## Liens pertinents

- [Blog : Types de données Python](/blog/python-data-types)
- [Cheat Sheet : Formatage de chaînes](/cheatsheet/string-formatting)
- [int()](/builtin/int)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [format()](/builtin/format)

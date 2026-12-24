---
title: 'Fonction intégrée Python str() - Fiche mémo Python'
description: "Retourne une version chaîne de l'objet. Si aucun objet n'est fourni, retourne une chaîne vide. Sinon, le comportement de str() dépend si l'encodage ou les erreurs sont spécifiés."
---

# Fonction intégrée Python str()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/functions.html#func-str)**
>
> Retourne une version chaîne de caractères de l'objet. Si aucun objet n'est fourni, retourne la chaîne vide. Sinon, le comportement de str() dépend si un encodage ou des erreurs sont spécifiés.

## Introduction

La fonction `str()` en Python est une fonction intégrée qui retourne une version chaîne de caractères d'un objet. Si aucun objet n'est fourni, elle retourne une chaîne vide. C'est une fonction polyvalente pour convertir d'autres types de données en chaînes de caractères.

## Exemples

```python
# transformer un entier en chaîne de caractères
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transformer un flottant en chaîne de caractères
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# retourner une chaîne de caractères vide
str()
```

```output
''
```

## Liens pertinents

- [Cheat Sheet : Manipulation des chaînes de caractères](/cheatsheet/manipulating-strings)
- [Cheat Sheet : Formatage des chaînes de caractères](/cheatsheet/string-formatting)
- [Blog : Types de données Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

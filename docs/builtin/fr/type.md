---
title: 'Fonction intégrée Python type() - Aide-mémoire Python'
description: "Avec un argument, retourne le type d'un objet. La valeur de retour est un objet type et généralement le même objet que celui retourné par object.__class__."
---

# Fonction intégrée Python type()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#type)**
>
> Avec un seul argument, retourne le type d'un objet. La valeur de retour est un objet de type et généralement le même objet que celui retourné par object.__class__.

## Introduction

La fonction `type()` en Python est une fonction intégrée qui retourne le type d'un objet. C'est un outil fondamental pour comprendre les types de données avec lesquels vous travaillez en Python.

## Examples

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## Relevant links

- [Types de Données](/cheatsheet/basics#types-de-donnees)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

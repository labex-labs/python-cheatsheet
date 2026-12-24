---
title: 'Fonction intégrée reversed() en Python - Aide-mémoire Python'
description: 'Retourne un itérateur inversé. seq doit être un objet possédant une méthode __reversed__() ou supportant le protocole de séquence (méthode __len__() et méthode __getitem__() avec des arguments entiers commençant à 0).'
---

# Fonction intégrée Python reversed()

> **De la [documentation Python 3](https://docs.python.org/3/library/functions.html#reversed)**
>
> Retourne un itérateur inversé. seq doit être un objet qui possède une méthode __reversed__() ou prend en charge le protocole de séquence (la méthode __len__() et la méthode __getitem__() avec des arguments entiers commençant à 0).

## Introduction

La fonction `reversed()` retourne un itérateur inversé. Cela signifie qu'elle peut être utilisée pour parcourir une séquence (comme une [liste](/builtin/list), un [tuple](/builtin/tuple) ou une [chaîne de caractères](/builtin/str)) dans l'ordre inverse. Elle ne modifie pas la séquence originale mais fournit plutôt un nouvel itérateur qui produit les éléments de la fin au début.

### Exemples

Pour obtenir une liste inversée, vous pouvez convertir l'itérateur en liste :

```python
my_list = [1, 2, 3, 4, 5]
reversed_list = list(reversed(my_list))
print(reversed_list)
```

```output
[5, 4, 3, 2, 1]
```

Vous pouvez également l'itérer directement dans une boucle `for` :

```python
for char in reversed("hello"):
    print(char)
```

```output
o
l
l
e
h
```

Voici un autre exemple démontrant le comportement de l'itérateur :

```python
i = reversed([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
3
2
1
```

## Liens pertinents

- [Cheat Sheet : Flux de contrôle (boucles for)](/cheatsheet/control-flow)
- [Cheat Sheet : Listes et Tuples](/cheatsheet/lists-and-tuples)
- [sorted()](/builtin/sorted)
- [len()](/builtin/len)
- [next()](/builtin/next)
- [list()](/builtin/list)
- [iter()](/builtin/iter)

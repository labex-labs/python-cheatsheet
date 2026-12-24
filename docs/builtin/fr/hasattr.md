---
title: 'Fonction intégrée Python hasattr() - Aide-mémoire Python'
description: "Les arguments sont un objet et une chaîne de caractères. Le résultat est Vrai si la chaîne est le nom d'un des attributs de l'objet, Faux sinon. (Ceci est implémenté en appelant getattr(objet, nom) et en vérifiant si cela lève une AttributeError ou non.)"
---

# La fonction intégrée Python hasattr()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#hasattr)**
>
> Les arguments sont un objet et une chaîne de caractères. Le résultat est `True` si la chaîne est le nom d'un des attributs de l'objet, `False` sinon. (Ceci est implémenté en appelant [getattr(object, name)](/builtin/getattr) et en vérifiant si cela lève une AttributeError ou non.)

## Introduction

La fonction `hasattr()` vérifie si un objet possède un attribut donné. Elle prend l'objet et le nom de l'attribut (sous forme de chaîne de caractères) comme arguments et retourne `True` si l'attribut existe, et `False` sinon.

### Example

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Liens pertinents

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [Bases de l'OOP](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

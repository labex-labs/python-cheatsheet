---
title: 'Fonction intégrée Python delattr() - Aide-mémoire Python'
description: "Ceci est un parent de setattr(). Les arguments sont un objet et une chaîne de caractères. La chaîne doit être le nom d'un des attributs de l'objet. La fonction supprime l'attribut nommé, à condition que l'objet le permette. Par exemple, delattr(x, 'foobar') est équivalent à del x.foobar."
---

# La fonction intégrée Python delattr()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#delattr)**
>
> C'est un parent de `setattr()`. Les arguments sont un objet et une chaîne de caractères. La chaîne doit être le nom d'un des attributs de l'objet. La fonction supprime l'attribut nommé, à condition que l'objet le permette. Par exemple, `delattr(x, 'foobar')` est équivalent à `del x.foobar`.

## Introduction

La fonction `delattr()` en Python est utilisée pour supprimer un attribut d'un objet. C'est l'équivalent de `setattr()` et [`getattr()`](/builtin/getattr).

## Syntaxe

```python
delattr(object, name)
```

- **object**: L'objet duquel l'attribut doit être supprimé.
- **name**: Le nom de l'attribut à supprimer, donné sous forme de chaîne de caractères.

## Exemples

### Suppression d'un attribut d'un objet

```python
class Person:
    name = "John"
    age = 30

person = Person()
print(person.__dict__)
delattr(person, "age")
print(person.__dict__)
```

```output
{'name': 'John', 'age': 30}
{'name': 'John'}
```

### Suppression d'un attribut inexistant

```python
class Person:
    name = "John"

person = Person()
try:
    delattr(person, "age")
except AttributeError as e:
    print(f"Error: {e}")
```

```output
Error: age
```

## Liens pertinents

- [`setattr()`](/builtin/setattr)
- [`getattr()`](/builtin/getattr)
- [`hasattr()`](/builtin/hasattr)
- [Bases de l'OOP](/cheatsheet/oop-basics)

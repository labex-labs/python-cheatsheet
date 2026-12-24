---
title: 'Fonction intégrée Python object() - Aide-mémoire Python'
description: "Retourne un nouvel objet sans caractéristiques. object est la base de toutes les classes. Il possède des méthodes communes à toutes les instances des classes Python. Cette fonction n'accepte aucun argument."
---

# Fonction intégrée Python object()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#object)**
>
> Retourne un nouvel objet sans caractéristiques. object est une base pour toutes les classes. Il possède des méthodes communes à toutes les instances des classes Python. Cette fonction n'accepte aucun argument.

## Introduction

La fonction `object()` retourne un nouvel objet vide et sans caractéristiques. Cet objet est la base de toutes les classes en Python. Il n'a aucun attribut ou méthode spéciale.

Bien que vous puissiez créer des instances de `object`, ce n'est pas quelque chose que vous ferez souvent dans la programmation quotidienne. C'est plutôt une brique fondamentale du modèle objet de Python.

### Example

```python
# Create a new object
o = object()

# See its type
print(type(o))
```

```output
<class 'object'>
```

Note: Il n'a aucun attribut que vous pouvez définir. `o.name = "test"` lèverait un AttributeError.

## Relevant links

- [Cheat Sheet : Bases de l'OOP](/cheatsheet/oop-basics)
- [Blog : Types de données Python](/blog/python-data-types)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)
- [dir()](/builtin/dir)
- [hasattr()](/builtin/hasattr)
- [getattr()](/builtin/getattr)
- [delattr()](/builtin/delattr)

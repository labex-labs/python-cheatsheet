---
title: 'Fonction intégrée property() de Python - Aide-mémoire Python'
description: 'Retourne un attribut de propriété.'
---

# Fonction intégrée Python property()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#property)**
>
> Retourne un attribut de propriété.

## Introduction

La fonction `property()` est utilisée pour créer des attributs de propriété. Un attribut de propriété est un type spécial d'attribut qui possède des méthodes getter, setter et delete. Cela vous permet d'ajouter une logique à la récupération, à la définition ou à la suppression de la valeur d'un attribut.

Il est plus courant d'utiliser le décorateur `@property`, qui est une manière plus pratique d'utiliser `property()`.

### Exemple

Voici un exemple d'utilisation de `property()` pour créer un attribut en lecture seule :

```python
class Person:
    def __init__(self, name):
        self._name = name

    def get_name(self):
        print("Getting name")
        return self._name

    # Créer une propriété
    name = property(get_name)

p = Person("John")
print(p.name)  # Ceci appelle get_name()
```

```output
Getting name
John
```

Note : `p.name = "Jane"` lèverait une AttributeError car il n'y a pas de setter.

Et voici la manière la plus courante de le faire avec le décorateur `@property` :

```python
class Person:
    def __init__(self, name):
        self._name = name

    @property
    def name(self):
        print("Getting name")
        return self._name

p = Person("John")
print(p.name)
```

```output
Getting name
John
```

## Liens pertinents

- [Cheat Sheet : Bases de l'OOP](/cheatsheet/oop-basics)
- [Cheat Sheet : Décorateurs](/cheatsheet/decorators)
- [Cheat Sheet : Dataclasses](/cheatsheet/dataclasses)
- [getattr()](/builtin/getattr)
- [setattr()](/builtin/setattr)
- [delattr()](/builtin/delattr)

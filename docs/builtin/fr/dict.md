---
title: 'Fonction intégrée dict() de Python - Aide-mémoire Python'
description: "Créez un nouveau dictionnaire. L'objet dict est la classe de dictionnaire. Consultez dict et Types de mappage — dict pour la documentation sur cette classe."
---

# La fonction intégrée Python dict()

> **À partir de la [documentation Python 3](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Crée un nouveau dictionnaire. L'objet `dict` est la classe de dictionnaire.

Le constructeur `dict()` en Python est une manière polyvalente de créer des dictionnaires.

Vous pouvez créer un dictionnaire vide, ou créer un dictionnaire à partir d'arguments mots-clés ou à partir d'un [itérable](/builtin/iter) de paires clé-valeur.

## Exemples

**Création d'un dictionnaire vide :**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Création d'un dictionnaire avec des arguments mots-clés :**

```python
# Utilisation d'arguments mots-clés
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Création d'un dictionnaire à partir d'un itérable :**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Création d'un dictionnaire vide :

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Liens pertinents

- [`iter()`](/builtin/iter)
- [Dictionnaires](/cheatsheet/dictionaries)
- [Types de Données](/cheatsheet/basics#types-de-donnees)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

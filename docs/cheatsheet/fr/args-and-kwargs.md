---
title: 'Arguments et Mots-clés Python - Fiche de Référence Python'
description: 'args et kwargs peuvent sembler intimidants, mais ils sont faciles à maîtriser et confèrent flexibilité et lisibilité à vos fonctions.'
labUrl: 'https://labex.io/fr/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Arguments et Mots-clés Python

> **[Arguments et mots-clés Python expliqués simplement](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` et `**kwargs` peuvent sembler effrayants, mais la vérité est qu'ils ne sont pas si difficiles à comprendre et ont le pouvoir de donner beaucoup de flexibilité à vos fonctions.

## Args et Kwargs

`*args` et `**kwargs` vous permettent de passer un nombre indéfini d'arguments positionnels et de mots-clés lors de l'appel d'une fonction.

```python
# Définir une fonction qui accepte n'importe quel nombre d'arguments positionnels et de mots-clés
def some_function(*args, **kwargs):
    pass

# Appel avec un nombre quelconque d'arguments positionnels
some_function(arg1, arg2, arg3)

# Appel avec un nombre quelconque d'arguments de mots-clés
some_function(key1=arg1, key2=arg2, key3=arg3)

# Appel avec des arguments positionnels et des arguments de mots-clés
some_function(arg, key1=arg1)

# Ou appel sans aucun argument
some_function()
```

> **Conventions Python**
>
> Les mots `*args` et `**kwargs` sont des conventions. Ils ne sont pas imposés par l'interpréteur, mais considérés comme une bonne pratique par la communauté Python.

## Args

Vous pouvez accéder aux _arguments_ via la variable `args` :

```python
# *args collecte les arguments positionnels dans un tuple
def some_function(*args):
    print(f'Arguments passés: {args} en tant que {type(args)}')

# Passer plusieurs arguments - ils seront collectés dans le tuple args
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passés: ('arg1', 'arg2', 'arg3') en tant que <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
Quel type de données `*args` utilise pour collecter les arguments ?

- [ ] Une liste
- [x] Un tuple
- [ ] Un dictionnaire
- [ ] Un ensemble (set)

Le paramètre `*args` collecte les arguments positionnels dans un tuple. Cela permet à une fonction d'accepter un nombre quelconque d'arguments positionnels.
:::

## Kwargs

Les mots-clés sont accessibles via la variable `kwargs` :

```python
# **kwargs collecte les arguments de mots-clés dans un dictionnaire
def some_function(**kwargs):
    print(f'Mots-clés: {kwargs} en tant que {type(kwargs)}')

# Passer des arguments de mots-clés - ils seront collectés dans le dict kwargs
some_function(key1='arg1', key2='arg2')
```

```output
Mots-clés: {'key1': 'arg1', 'key2': 'arg2'} en tant que <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
Quel type de données `**kwargs` utilise pour collecter les arguments ?

- [ ] Une liste
- [ ] Un tuple
- [x] Un dictionnaire
- [ ] Un ensemble (set)

Le paramètre `**kwargs` collecte les arguments de mots-clés dans un dictionnaire. Cela permet à une fonction d'accepter un nombre quelconque d'arguments de mots-clés.
:::

## Déballer les arguments lors de l’appel

`*` développe un itérable en arguments positionnels et `**` transmet un dictionnaire sous forme d’arguments nommés. Affecter deux fois le même paramètre déclenche une `TypeError`.

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## Liens pertinents

- [Fonctions](/cheatsheet/functions)
- [Listes et Tuples](/cheatsheet/lists-and-tuples)
- [Dictionnaires Python](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

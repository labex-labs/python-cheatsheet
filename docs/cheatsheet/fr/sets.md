---
title: 'Ensembles Python - Aide-mémoire Python'
description: 'Python intègre plusieurs types de données intégrés pour organiser vos données : listes, dictionnaires, tuples et ensembles.'
labUrl: 'https://labex.io/fr/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Ensembles Python

Python est équipé de plusieurs types de données intégrés pour nous aider à organiser nos données. Ces structures comprennent les listes, les dictionnaires, les tuples et les **ensembles** (sets).

> **Extrait de la [documentation](https://docs.python.org/3/tutorial/datastructures.html#sets) Python 3**
>
> Un ensemble est une collection non ordonnée sans éléments dupliqués. Les utilisations de base comprennent le test d'appartenance et l'élimination des entrées dupliquées.

## Initialisation d'un ensemble

Il existe deux façons de créer des ensembles : en utilisant les accolades `{}` et la fonction intégrée `set()`

> **Ensembles Vides**
>
> Lors de la création d'un ensemble, assurez-vous de ne pas utiliser d'accolades vides `{}`, sinon vous obtiendrez un dictionnaire vide à la place.

```python
# Create set using curly braces or set() function
s = {1, 2, 3}  # Using curly braces
s = set([1, 2, 3])  # Using set() constructor

# Warning: empty {} creates a dictionary, not a set
s = {}  # this will create a dictionary instead of a set
type(s)  # Returns <class 'dict'>
```

```output
<class 'dict'>
```

## Collections non ordonnées d'éléments uniques

Un ensemble supprime automatiquement toutes les valeurs dupliquées.

```python
# Sets automatically remove duplicates
s = {1, 2, 3, 2, 3, 4}  # Duplicates are removed
s  # Returns {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
Que se passe-t-il lorsque vous créez un ensemble avec des valeurs dupliquées ?

- [x] Les doublons sont automatiquement supprimés
- [ ] Une erreur est levée
- [ ] L'ensemble conserve tous les doublons
- [ ] Seule la première occurrence est conservée

Les ensembles suppriment automatiquement les valeurs dupliquées. Un ensemble est une collection non ordonnée sans éléments dupliqués.
:::

Et en tant que type de données non ordonné, ils ne peuvent pas être indexés.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add et update

En utilisant la méthode `add()`, nous pouvons ajouter un seul élément à l'ensemble.

```python
# add() method: add a single element to the set
s = {1, 2, 3}
s.add(4)  # Add element 4
s
```

```output
{1, 2, 3, 4}
```

Et avec `update()`, plusieurs éléments :

```python
# update() method: add multiple elements from an iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Add multiple elements (duplicates ignored)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove et discard

Les deux méthodes supprimeront un élément de l'ensemble, mais `remove()` lèvera une `key error` si la valeur n'existe pas.

```python
# remove() method: remove element, raises KeyError if not found
s = {1, 2, 3}
s.remove(3)  # Remove element 3
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` ne lèvera aucune erreur.

```python
# discard() method: remove element, no error if not found
s = {1, 2, 3}
s.discard(3)  # Remove element 3 (safe, no error if missing)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
Quelle est la différence entre les méthodes `remove()` et `discard()` pour les ensembles ?

- [ ] `remove()` supprime un élément, `discard()` supprime tout
- [ ] Il n'y a aucune différence
- [x] `remove()` lève une erreur si l'élément n'existe pas, `discard()` non
- [ ] `remove()` est plus rapide

Les deux méthodes suppriment un élément d'un ensemble, mais `remove()` lève une `KeyError` si l'élément n'existe pas, tandis que `discard()` ne fait rien si l'élément est manquant.
:::

## set union

`union()` ou `|` créeront un nouvel ensemble contenant tous les éléments des ensembles fournis.

```python
# union(): combine all elements from multiple sets (no duplicates)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # or 's1 | s2' - returns {1, 2, 3, 4, 5}
```

```output
{1, 2, 3, 4, 5}
```

## set intersection

`intersection()` ou `&` renverront un ensemble contenant uniquement les éléments communs à tous.

```python
# intersection(): return elements common to all sets
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # or 's1 & s2 & s3' - returns {3}
```

```output
{3}
```

:::quiz cheatsheet-sets-3
Que retourne `intersection()` pour les ensembles ?

- [ ] Tous les éléments de tous les ensembles
- [x] Uniquement les éléments communs à tous les ensembles
- [ ] Les éléments du premier ensemble mais pas des autres
- [ ] Les éléments dans l'un ou l'autre ensemble mais pas les deux

La méthode `intersection()` retourne un ensemble contenant uniquement les éléments présents dans tous les ensembles comparés.
:::

## set difference

`difference()` ou `-` ne renverront que les éléments uniques au premier ensemble (l'ensemble invoqué).

```python
# difference(): return elements in first set but not in others
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # or 's1 - s2' - returns {1}
```

```output
{1}
```

```python
s2.difference(s1) # or 's2 - s1'
```

```output
{4}
```

## set symmetric_difference

`symmetric_difference()` ou `^` renverront tous les éléments qui ne sont pas communs entre eux.

```python
# symmetric_difference(): return elements in either set, but not both
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # or 's1 ^ s2' - returns {1, 4}
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
Que retourne `symmetric_difference()` pour deux ensembles ?

- [ ] Tous les éléments des deux ensembles
- [ ] Uniquement les éléments communs aux deux ensembles
- [ ] Les éléments du premier ensemble mais pas du second
- [x] Les éléments dans l'un ou l'autre ensemble, mais pas dans les deux

La méthode `symmetric_difference()` retourne un ensemble contenant les éléments qui sont dans l'un ou l'autre ensemble, mais pas dans les deux ensembles.
:::

## Tester plusieurs fois l’appartenance

Créez une seule fois l’ensemble de recherche. Filtrez la liste d’origine pour conserver l’ordre et les doublons.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Liens pertinents

- [Types de Données](/cheatsheet/basics#types-de-donnees)
- [Dictionnaires Python](/cheatsheet/dictionaries)
- [Listes et Tuples Python](/cheatsheet/lists-and-tuples)

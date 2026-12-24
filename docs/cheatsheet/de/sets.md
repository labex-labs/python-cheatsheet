---
title: 'Python Sets - Python Spickzettel'
description: 'Python verfügt über mehrere integrierte Datentypen, die uns bei der Organisation unserer Daten helfen. Diese Strukturen umfassen Listen, Dictionaries, Tupel und Mengen (Sets).'
labUrl: 'https://labex.io/de/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Python Mengen

Python ist mit mehreren integrierten Datentypen ausgestattet, die uns bei der Organisation unserer Daten helfen. Zu diesen Strukturen gehören Listen, Dictionaries, Tupel und **Mengen** (Sets).

> **Aus der Python 3 [Dokumentation](https://docs.python.org/3/tutorial/datastructures.html#sets)**
>
> Eine Menge ist eine ungeordnete Sammlung ohne doppelte Elemente. Zu den grundlegenden Verwendungszwecken gehören die Mitgliedschaftsprüfung und das Eliminieren doppelter Einträge.

## Initialisieren einer Menge

Es gibt zwei Möglichkeiten, Mengen zu erstellen: mit geschweiften Klammern `{}` und der integrierten Funktion `set()`.

> **Leere Mengen**
>
> Stellen Sie beim Erstellen einer Menge sicher, dass Sie nicht leere geschweifte Klammern `{}` verwenden, da Sie sonst stattdessen ein leeres Dictionary erhalten.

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

## Ungeordnete Sammlungen eindeutiger Elemente

Eine Menge entfernt automatisch alle doppelten Werte.

```python
# Sets automatically remove duplicates
s = {1, 2, 3, 2, 3, 4}  # Duplicates are removed
s  # Returns {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
What happens when you create a set with duplicate values?

- [x] Duplicates are automatically removed
- [ ] An error is raised
- [ ] The set keeps all duplicates
- [ ] Only the first occurrence is kept

Sets automatically remove duplicate values. A set is an unordered collection with no duplicate elements.
:::

Und als ungeordnete Datenstruktur können sie nicht indiziert werden.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add und update

Mit der Methode `add()` können wir ein einzelnes Element zur Menge hinzufügen.

```python
# add() method: add a single element to the set
s = {1, 2, 3}
s.add(4)  # Add element 4
s
```

```output
{1, 2, 3, 4}
```

Und mit `update()` mehrere:

```python
# update() method: add multiple elements from an iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Add multiple elements (duplicates ignored)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove und discard

Beide Methoden entfernen ein Element aus der Menge, aber `remove()` löst einen `key error` aus, wenn der Wert nicht existiert.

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

`discard()` löst keine Fehler aus.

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
What is the difference between `remove()` and `discard()` methods for sets?

- [ ] `remove()` removes one element, `discard()` removes all
- [ ] There is no difference
- [x] `remove()` raises an error if element doesn't exist, `discard()` does not
- [ ] `remove()` is faster

Both methods remove an element from a set, but `remove()` raises a `KeyError` if the element doesn't exist, while `discard()` does nothing if the element is missing.
:::

## set union

`union()` oder `|` erstellen eine neue Menge mit allen Elementen aus den angegebenen Mengen.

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

`intersection()` oder `&` geben eine Menge zurück, die nur die Elemente enthält, die allen gemeinsam sind.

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
What does `intersection()` return for sets?

- [ ] All elements from all sets
- [x] Only elements that are common to all sets
- [ ] Elements in the first set but not in others
- [ ] Elements in either set but not both

The `intersection()` method returns a set containing only elements that are present in all the sets being compared.
:::

## set difference

`difference()` oder `-` geben nur die Elemente zurück, die für die erste Menge (die aufgerufene Menge) eindeutig sind.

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

`symmetric_difference()` oder `^` geben alle Elemente zurück, die zwischen ihnen nicht gemeinsam sind.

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
What does `symmetric_difference()` return for two sets?

- [ ] All elements from both sets
- [ ] Only elements common to both sets
- [ ] Elements in the first set but not in the second
- [x] Elements in either set, but not in both

The `symmetric_difference()` method returns a set containing elements that are in either set, but not in both sets.
:::

## Mitgliedschaft wiederholt prüfen

Erstelle die Menge für die Suche nur einmal. Filtere die ursprüngliche Liste, damit Reihenfolge und doppelte Werte erhalten bleiben.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Relevante Links

- [Datentypen](/cheatsheet/basics#datentypen)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)

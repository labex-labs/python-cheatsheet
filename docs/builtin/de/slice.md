---
title: 'Python slice()-Funktion – Python Spickzettel'
description: 'Gibt ein Slice-Objekt zurück, das die durch range(start, stop, step) angegebenen Indizes darstellt. Die Argumente start und step sind standardmäßig None. Slice-Objekte haben schreibgeschützte Datenattribute start, stop und step, die lediglich die Argumentwerte (oder deren Standardwerte) zurückgeben.'
---

# Python slice() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#slice)**
>
> Gibt ein Slice-Objekt zurück, das die durch range(start, stop, step) angegebene Menge von Indizes darstellt. Die Argumente start und step haben standardmäßig den Wert None. Slice-Objekte haben schreibgeschützte Datenattribute start, stop und step, die lediglich die Argumentwerte (oder deren Standardwerte) zurückgeben.

## Einführung

Die `slice()` Funktion in Python gibt ein Slice-Objekt zurück, das zum Slicen von Sequenzen wie Listen, Tupeln oder Strings verwendet werden kann. Ein Slice-Objekt repräsentiert eine Menge von Indizes, die durch `start`, `stop` und `step` angegeben werden.

## Beispiele

```python
furniture = ['table', 'chair', 'rack', 'shelf']

print(furniture[0:4])
print(furniture[1:3])
print(furniture[0:-1])
print(furniture[:2])
print(furniture[1:])
print(furniture[:])
```

```output
['table', 'chair', 'rack', 'shelf']
['chair', 'rack']
['table', 'chair', 'rack']
['table', 'chair']
['chair', 'rack', 'shelf']
['table', 'chair', 'rack', 'shelf']
```

Das Slicen der vollständigen Liste führt zu einer Kopie:

```python
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]
print(spam2)

spam.append('dog')
print(spam)
print(spam2)
```

```output
['cat', 'bat', 'rat', 'elephant']
['cat', 'bat', 'rat', 'elephant', 'dog']
['cat', 'bat', 'rat', 'elephant']
```

## Relevante Links

- [Cheat Sheet: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Bearbeiten von Strings](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Modul: itertools (islice)](/modules/itertools-module)
- [range()](/builtin/range)
- [len()](/builtin/len)
- [reversed()](/builtin/reversed)
- [sorted()](/builtin/sorted)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [map()](/builtin/map)
- [filter()](/builtin/filter)

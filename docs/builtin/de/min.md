---
title: 'Python min()-Funktion – Python Spickzettel'
description: 'Gibt das kleinste Element in einem iterierbaren Objekt oder das kleinste von zwei oder mehr Argumenten zurück.'
---

# Python min() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#min)**
>
> Gibt das kleinste Element in einem iterierbaren Objekt oder das kleinste von zwei oder mehr Argumenten zurück.

## Einführung

Die `min()` Funktion ist das Gegenstück zu [max()](/builtin/max). Sie kann auf zwei Arten verwendet werden:

1. Mit einem iterierbaren Objekt (wie einer [Liste](/builtin/list) oder einem [Tupel](/builtin/tuple)) gibt sie das kleinste Element zurück.
2. Mit zwei oder mehr Argumenten gibt sie das kleinste davon zurück.

### Beispiele

**Das Minimum in einem iterierbaren Objekt finden:**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**Das Minimum mehrerer Argumente finden:**

```python
print(min(10, 20, 5))
```

```output
5
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

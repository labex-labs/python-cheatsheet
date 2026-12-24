---
title: 'Python max()-Funktion – Python Spickzettel'
description: 'Gibt das größte Element in einem iterierbaren Objekt oder das größte von zwei oder mehr Argumenten zurück.'
---

# Python max() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#max)**
>
> Gibt das größte Element in einem iterierbaren Objekt oder das größte von zwei oder mehr Argumenten zurück.

## Einführung

Die Funktion `max()` kann auf zwei Arten verwendet werden:

1. Mit einem iterierbaren Objekt (wie einer [Liste](/builtin/list) oder einem [Tupel](/builtin/tuple)) gibt sie das größte Element zurück.
2. Mit zwei oder mehr Argumenten gibt sie das größte davon zurück.

### Beispiele

**Das Maximum in einem iterierbaren Objekt finden:**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**Das Maximum mehrerer Argumente finden:**

```python
print(max(10, 20, 5))
```

```output
20
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

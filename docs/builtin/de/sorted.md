---
title: 'Python sorted()-Funktion – Python Spickzettel'
description: 'Gibt eine neue sortierte Liste aus den Elementen im iterierbaren Objekt zurück.'
---

# Python eingebaute Funktion sorted()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#sorted)**
>
> Gibt eine neue sortierte Liste aus den Elementen im iterierbaren Objekt zurück.

## Einführung

Die Funktion `sorted()` gibt eine neue sortierte Liste aus den Elementen eines iterierbaren Objekts zurück. Sie modifiziert das ursprüngliche iterierbare Objekt nicht.

Sie können auch den Parameter `reverse` verwenden, um in absteigender Reihenfolge zu sortieren.

### Beispiele

**Sortieren einer Liste von Zahlen:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Sortieren einer Liste von Zeichenketten:**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**In umgekehrter Reihenfolge sortieren:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Spickzettel: Dictionaries](/cheatsheet/dictionaries)
- [Spickzettel: Funktionen (für das key Argument)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

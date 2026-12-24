---
title: 'Python list()-Funktion – Python Spickzettel'
description: 'list ist keine Funktion, sondern ein veränderbarer Sequenztyp, wie in Listen und Sequenztypen – list, tuple, range dokumentiert.'
---

# Python list() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#list)**
>
> Anstatt einer Funktion ist `list` tatsächlich ein veränderbarer Sequenztyp, wie in Listen und Sequenztypen dokumentiert — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Einführung

In Python ist `list` keine Funktion, sondern ein eingebauter veränderbarer Sequenztyp. Das bedeutet, es ist eine Datenstruktur, die eine geordnete Sammlung von Elementen enthalten kann, und Sie können ihren Inhalt ändern. Sie können eine Liste mit eckigen Klammern `[]` oder dem Konstruktor `list()` erstellen.

## Beispiele

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Spickzettel: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Comprehensions Schritt für Schritt](/blog/python-comprehensions-step-by-step)
- [Blog: Python Datentypen](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

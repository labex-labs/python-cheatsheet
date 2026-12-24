---
title: 'Python len()-Funktion – Python Spickzettel'
description: 'Gibt die Länge (Anzahl der Elemente) eines Objekts zurück. Das Argument kann eine Sequenz (wie String, Bytes, Tupel, Liste oder Range) oder eine Sammlung (wie Dictionary, Set oder Frozenset) sein.'
---

# Python len()-Built-in-Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#len)**
>
> Gibt die Länge (die Anzahl der Elemente) eines Objekts zurück. Das Argument kann eine Sequenz (wie eine Zeichenkette, Bytes, [tuple](/builtin/tuple), [list](/builtin/list) oder [range](/builtin/range)) oder eine Sammlung (wie ein [dictionary](/builtin/dict), [set](/builtin/set) oder [frozenset](/builtin/frozenset)) sein.

## Einführung

Die `len()`-Funktion in Python ist eine eingebaute Funktion, die die Anzahl der Elemente (Länge) eines Objekts zurückgibt. Das Objekt kann eine Sequenz (wie eine Zeichenkette, Liste, Tupel) oder eine Sammlung (wie ein Wörterbuch oder eine Menge) sein.

## Beispiel

Gibt die Anzahl der Elemente eines Objekts zurück:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Test auf Leerheit

> **Test auf Leerheit**
>
> Tests auf Leerheit von Zeichenketten, Listen, Wörterbüchern usw. sollten nicht
> `len` verwenden, sondern die direkte boolesche Auswertung bevorzugen.

```python
a = [1, 2, 3]

# schlecht
if len(a) > 0:  # ergibt True
    print("the list is not empty!")

# gut
if a:  # ergibt True
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## Relevante Links

- [Cheat Sheet: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Wörterbücher](/cheatsheet/dictionaries)
- [Cheat Sheet: Mengen](/cheatsheet/sets)
- [Blog: Python Datentypen](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

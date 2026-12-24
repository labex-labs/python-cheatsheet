---
title: 'Python tuple()-Funktion – Python Spickzettel'
description: 'tuple ist keine Funktion, sondern ein unveränderlicher Sequenztyp, wie in Tupel und Sequenztypen – list, tuple, range dokumentiert.'
---

# Python tuple() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#tuple)**
>
> Anstatt eine Funktion zu sein, ist tuple() eigentlich ein unveränderlicher Sequenztyp, wie in Tupel und Sequenztypen — list, tuple, range dokumentiert.

## Einführung

Obwohl `tuple` technisch gesehen ein Typ ist, kann es wie eine Funktion verwendet werden, um Tupel zu erstellen. Tupel sind unveränderliche Sequenzen, was bedeutet, dass sie nach ihrer Erstellung nicht mehr geändert werden können.

Der Konstruktor `tuple()` kann verwendet werden, um ein leeres Tupel zu erstellen oder um ein iterierbares Objekt (wie eine Liste) in ein Tupel umzuwandeln.

### Beispiele

**Ein leeres Tupel erstellen:**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Ein Tupel aus einer Liste erstellen:**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Spickzettel: \*args und \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog: Python Datentypen](/blog/python-data-types)
- [Blog: \*args und \*\*kwargs erklärt](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

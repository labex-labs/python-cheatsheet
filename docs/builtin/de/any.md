---
title: 'Python any()-Funktion – Python Spickzettel'
description: 'Gibt True zurück, wenn mindestens ein Element des Iterierbaren wahr ist. Bei einem leeren Iterierbaren wird False zurückgegeben.'
---

# Python any() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#any)**
>
> Gibt True zurück, wenn mindestens ein Element des Iterierbaren wahr ist. Wenn das Iterierbare leer ist, wird False zurückgegeben.

## Einführung

Die `any()` Funktion in Python ist eine eingebaute Funktion, die prüft, ob mindestens ein Element in einem Iterierbaren `True` ist. Sie gibt `True` zurück, wenn irgendein Element als wahr ausgewertet wird, und `False`, wenn das Iterierbare leer ist oder alle Elemente falsch sind. Dies ist nützlich, um schnell festzustellen, ob eine Bedingung von einem beliebigen Element in einer Sammlung erfüllt wird.

## Beispiele

```python
# Alle Werte sind falsy
any([0, '', False])

# Enthält einen truthy Wert (2)
any([0, 2, False])

# Ein leeres Iterierbares wird als False betrachtet
any([])
```

```output
False
True
False
```

## Relevante Links

- [Cheat Sheet: Kontrollfluss](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Datentypen](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

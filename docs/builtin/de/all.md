---
title: 'Python all()-Funktion – Python Spickzettel'
description: 'Gibt True zurück, wenn alle Elemente des Iterierbaren wahr sind (oder wenn das Iterierbare leer ist).'
---

# Python all() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#all)**
>
> Gibt True zurück, wenn alle Elemente des Iterierbaren wahr sind (oder wenn das Iterierbare leer ist).

## Einführung

Die `all()` Funktion in Python ist eine eingebaute Funktion, die prüft, ob alle Elemente in einem Iterierbaren `True` sind. Sie gibt `True` zurück, wenn jedes Element als wahr ausgewertet wird oder wenn das Iterierbare leer ist. Dies ist nützlich, um Bedingungen über eine Sammlung von Elementen hinweg zu validieren, wie z. B. die Überprüfung, ob alle Zahlen in einer Liste positiv sind oder ob alle erforderlichen Felder in einem Formular ausgefüllt sind.

## Beispiele

```python
# Alle Werte sind wahrheitsgemäß (truthy)
all([1, 2, 3])

# Enthält einen nicht wahrheitsgemäßen (falsy) Wert (0)
all([1, 0, 3])

# Enthält einen nicht wahrheitsgemäßen (falsy) Wert (leerer String)
all(['a', '', 'c'])

# Ein leeres Iterierbares wird als True betrachtet
all([])
```

```output
True
False
False
True
```

## Relevante Links

- [Cheat Sheet: Kontrollfluss](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Datentypen](/blog/python-data-types)
- [any()](/builtin/any)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

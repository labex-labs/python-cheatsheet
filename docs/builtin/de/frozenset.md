---
title: 'Python frozenset()-Funktion – Python Spickzettel'
description: 'Gibt ein neues frozenset-Objekt zurück, optional mit Elementen aus einem iterierbaren Objekt. frozenset ist eine eingebaute Klasse. Siehe frozenset und Set-Typen — set, frozenset für Dokumentation zu dieser Klasse.'
---

# Python frozenset()-Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Gibt ein neues frozenset-Objekt zurück, optional mit Elementen aus einem iterierbaren Objekt. [frozenset](/builtin/frozenset) ist eine eingebaute Klasse. Siehe [frozenset](/builtin/frozenset) und Set Types — [set](/builtin/set), [frozenset](/builtin/frozenset) für Dokumentation zu dieser Klasse.

## Einführung

Die Funktion `frozenset()` in Python ist eine eingebaute Funktion, die eine unveränderliche, hashbare Menge (Set) aus einem iterierbaren Objekt erstellt. Im Gegensatz zu einem regulären `set` kann ein `frozenset` nach seiner Erstellung nicht mehr geändert werden, was bedeutet, dass Sie keine Elemente hinzufügen oder entfernen können. Diese Unveränderlichkeit macht es geeignet für die Verwendung als Dictionary-Schlüssel oder als Element in einem anderen Set.

## Beispiele

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Relevante Links

- [`set()`](/builtin/set)
- [Sets](/cheatsheet/sets)
- [Python Sets: Was, Warum und Wie](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

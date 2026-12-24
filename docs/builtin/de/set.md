---
title: 'Python set()-Funktion – Python Spickzettel'
description: 'Gibt ein neues Set-Objekt zurück, optional mit Elementen aus einem Iterable. set ist eine eingebaute Klasse. Siehe set und Set-Typen — set, frozenset für die Dokumentation dieser Klasse.'
---

# Python set() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#set)**
>
> Gibt ein neues Set-Objekt zurück, optional mit Elementen aus einem iterierbaren Objekt. set ist eine eingebaute Klasse. Siehe [set](/cheatsheet/sets) und Set Types — set, frozenset für Dokumentation zu dieser Klasse.

## Einführung

Der `set()`-Konstruktor erstellt ein neues Set. Ein Set ist eine ungeordnete Sammlung eindeutiger Elemente. Sie können ein leeres Set erstellen oder ein Set aus einem iterierbaren Objekt erstellen.

### Beispiele

**Ein leeres Set erstellen:**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Ein Set aus einer Liste erstellen (Duplikate werden entfernt):**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Relevante Links

- [Cheat Sheet: Sets](/cheatsheet/sets)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Sets - Was, Warum, Wie](/blog/python-sets-what-why-how)
- [Blog: Python Datentypen](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

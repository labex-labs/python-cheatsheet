---
title: 'Python id() eingebaute Funktion – Python Spickzettel'
description: 'Gibt die „Identität“ eines Objekts zurück. Dies ist eine Ganzzahl, die für dieses Objekt während seiner Lebensdauer garantiert eindeutig und konstant ist. Zwei Objekte mit nicht überlappenden Lebensdauern können denselben id()-Wert haben.'
---

# Python eingebaute Funktion id()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#id)**
>
> Gibt die „Identität“ eines Objekts zurück. Dies ist eine ganze Zahl, die für dieses Objekt während seiner Lebensdauer garantiert eindeutig und konstant ist. Zwei Objekte mit sich nicht überschneidenden Lebensdauern können denselben id()-Wert haben.

## Einführung

Die Funktion `id()` gibt eine eindeutige Ganzzahl zurück, die ein Objekt im Speicher identifiziert. Diese ID ist garantiert einzigartig für die Lebensdauer des Objekts. Es ist im Wesentlichen die Speicheradresse des Objekts.

### Beispiele

```python
x = 10
y = 10
z = 20

print(id(x))
print(id(y))  # gleich wie id(x), da Python kleine Ganzzahlen zwischenspeichert
print(id(z))
print(id(1))
print(id('1'))
print(id([1, 2]))
```

```output
4331368528
4331368528
4331368560
4331368496
4331368560
4331368560
```

## Relevante Links

- [hash()](/builtin/hash)
- [object()](/builtin/object)
- [OOP Grundlagen](/cheatsheet/oop-basics)
- [Python Datentypen](/blog/python-data-types)
- [type()](/builtin/type)

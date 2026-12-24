---
title: 'Python hasattr()-Funktion – Python Spickzettel'
description: 'Die Argumente sind ein Objekt und ein String. Das Ergebnis ist True, wenn der String der Name eines Attributs des Objekts ist, andernfalls False. (Dies wird durch Aufruf von getattr(object, name) und Prüfung, ob ein AttributeError ausgelöst wird, implementiert.)'
---

# Python hasattr() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#hasattr)**
>
> Die Argumente sind ein Objekt und ein String. Das Ergebnis ist True, wenn der String der Name eines der Attribute des Objekts ist, False andernfalls. (Dies wird implementiert, indem [getattr(object, name)](/builtin/getattr) aufgerufen wird und geprüft wird, ob eine AttributeError ausgelöst wird oder nicht.)

## Einführung

Die Funktion `hasattr()` prüft, ob ein Objekt ein gegebenes Attribut besitzt. Sie nimmt das Objekt und den Attributnamen (als String) als Argumente entgegen und gibt `True` zurück, wenn das Attribut existiert, andernfalls `False`.

### Beispiel

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Relevante Links

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [OOP Grundlagen](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

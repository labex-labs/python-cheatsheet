---
title: 'Python delattr() eingebaute Funktion - Python Spickzettel'
description: "Dies ist ein Verwandter von setattr(). Die Argumente sind ein Objekt und ein String. Der String muss der Name eines der Attribute des Objekts sein. Die Funktion löscht das benannte Attribut, sofern das Objekt dies zulässt. Zum Beispiel entspricht delattr(x, 'foobar') dem Befehl del x.foobar."
---

# Python delattr() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#delattr)**
>
> Dies ist ein Verwandter von `setattr()`. Die Argumente sind ein Objekt und ein String. Der String muss der Name eines der Attribute des Objekts sein. Die Funktion löscht das benannte Attribut, sofern das Objekt dies zulässt. Zum Beispiel ist `delattr(x, 'foobar')` äquivalent zu `del x.foobar`.

## Einführung

Die Funktion `delattr()` in Python wird verwendet, um ein Attribut von einem Objekt zu löschen. Sie ist das Gegenstück zu `setattr()` und [`getattr()`](/builtin/getattr).

## Syntax

```python
delattr(object, name)
```

- **object**: Das Objekt, von dem das Attribut gelöscht werden soll.
- **name**: Der Name des zu löschenden Attributs, angegeben als String.

## Beispiele

### Löschen eines Attributs von einem Objekt

```python
class Person:
    name = "John"
    age = 30

person = Person()
print(person.__dict__)
delattr(person, "age")
print(person.__dict__)
```

```output
{'name': 'John', 'age': 30}
{'name': 'John'}
```

### Löschen eines nicht existierenden Attributs

```python
class Person:
    name = "John"

person = Person()
try:
    delattr(person, "age")
except AttributeError as e:
    print(f"Error: {e}")
```

```output
Error: age
```

## Relevante Links

- [`setattr()`](/builtin/setattr)
- [`getattr()`](/builtin/getattr)
- [`hasattr()`](/builtin/hasattr)
- [OOP Grundlagen](/cheatsheet/oop-basics)

---
title: 'Python dict()-Funktion – Python Spickzettel'
description: 'Erstellt ein neues Dictionary. Das dict-Objekt ist die Dictionary-Klasse. Siehe dict und Mapping Types — dict für Dokumentation zu dieser Klasse.'
---

# Python dict() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Erstellt ein neues Dictionary. Das `dict`-Objekt ist die Dictionary-Klasse.

Der `dict()`-Konstruktor in Python ist eine vielseitige Möglichkeit, Dictionaries zu erstellen.

Sie können ein leeres Dictionary erstellen oder ein Dictionary aus Schlüsselwortargumenten oder aus einem [Iterable](/builtin/iter) von Schlüssel-Wert-Paaren erstellen.

## Beispiele

**Erstellen eines leeren Dictionaries:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Erstellen eines Dictionaries mit Schlüsselwortargumenten:**

```python
# Verwendung von Schlüsselwortargumenten
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Erstellen eines Dictionaries aus einem Iterable:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Erstellen eines leeren Dictionaries:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Relevante Links

- [`iter()`](/builtin/iter)
- [Dictionaries](/cheatsheet/dictionaries)
- [Python Datentypen](/blog/python-data-types)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

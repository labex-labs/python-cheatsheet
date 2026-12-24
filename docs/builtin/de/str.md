---
title: 'Python str()-Funktion – Python Spickzettel'
description: 'Gibt eine String-Version des Objekts zurück. Wenn kein Objekt angegeben ist, wird ein leerer String zurückgegeben. Andernfalls hängt das Verhalten von str() davon ab, ob Kodierung oder Fehler angegeben sind.'
---

# Python str() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#func-str)**
>
> Gibt eine String-Version des Objekts zurück. Wenn kein Objekt angegeben wird, wird ein leerer String zurückgegeben. Andernfalls hängt das Verhalten von str() davon ab, ob Kodierung oder Fehler angegeben werden.

## Einführung

Die `str()` Funktion in Python ist eine eingebaute Funktion, die eine String-Version eines Objekts zurückgibt. Wenn kein Objekt angegeben wird, gibt sie einen leeren String zurück. Es ist eine vielseitige Funktion zur Konvertierung anderer Datentypen in Strings.

## Beispiele

```python
# transform an integer to a string
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transform a float to string
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# return an empty string
str()
```

```output
''
```

## Relevante Links

- [Cheat Sheet: Zeichenketten bearbeiten](/cheatsheet/manipulating-strings)
- [Cheat Sheet: String-Formatierung](/cheatsheet/string-formatting)
- [Blog: Python Datentypen](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

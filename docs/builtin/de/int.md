---
title: 'Python int()-Funktion – Python Spickzettel'
description: 'Gibt ein Ganzzahl-Objekt zurück, das aus einer Zahl oder Zeichenkette x erstellt wurde, oder 0, wenn keine Argumente angegeben sind.'
---

# Python int() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#int)**
>
> Gibt ein ganzzahliges Objekt zurück, das aus einer Zahl oder einem String x erstellt wurde, oder gibt 0 zurück, wenn keine Argumente angegeben werden.

## Einführung

Die `int()` Funktion in Python ist eine eingebaute Funktion, mit der Sie einen Wert in eine Ganzzahl umwandeln können. Sie kann einen String oder eine Zahl als Argument entgegennehmen und gibt das ganzzahlige Äquivalent zurück. Dies ist besonders nützlich, wenn Sie mathematische Operationen durchführen müssen, die ganze Zahlen erfordern, oder wenn Sie sicherstellen müssen, dass ein Wert vom Typ Ganzzahl ist.

## Beispiele

```python
# transform a string to an integer
from_integer = int('29')
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'int'>
```

```python
# transform a float to integer
from_float = int(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3
<class 'int'>
```

```python
# return 0 if no arguments are given
int()
```

```output
0
```

## Relevante Links

- [float()](/builtin/float)
- [str()](/builtin/str)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [bin()](/builtin/bin)
- [Python Datentypen](/blog/python-data-types)
- [bool()](/builtin/bool)
- [complex()](/builtin/complex)

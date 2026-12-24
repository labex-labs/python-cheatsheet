---
title: 'Python oct()-Funktion – Python Spickzettel'
description: 'Konvertiert eine Ganzzahl in einen Oktalstring, der mit „0o“ vorangestellt ist. Das Ergebnis ist ein gültiger Python-Ausdruck. Wenn x kein Python-int-Objekt ist, muss es eine __index__()-Methode definieren, die eine Ganzzahl zurückgibt.'
---

# Python oct()-Funktion (eingebaut)

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#oct)**
>
> Konvertiert eine Ganzzahl in eine oktale Zeichenkette, die mit „0o“ präfixiert ist. Das Ergebnis ist ein gültiger Python-Ausdruck. Wenn x kein Python [int](/builtin/int)-Objekt ist, muss es eine __index__()-Methode definieren, die eine Ganzzahl zurückgibt.

## Einführung

Die Funktion `oct()` konvertiert eine Ganzzahl in ihre oktale Darstellung. Die resultierende Zeichenkette ist mit „0o“ präfixiert, um anzuzeigen, dass es sich um eine Oktalzahl handelt.

### Beispiele

Hier sind einige Beispiele für die Verwendung von `oct()`:

```python
# Konvertiere Ganzzahlen in Oktal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## Relevante Links

- [Blog: Python Datentypen](/blog/python-data-types)
- [Spickzettel: String-Formatierung](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

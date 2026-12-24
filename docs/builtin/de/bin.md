---
title: 'Python bin()-Funktion – Python Spickzettel'
description: 'Konvertiert eine Ganzzahl in einen binären String, dem „0b“ vorangestellt ist. Das Ergebnis ist ein gültiger Python-Ausdruck. Wenn x kein Python-int-Objekt ist, muss es eine __index__()-Methode definieren, die eine Ganzzahl zurückgibt.'
---

# Python eingebaute Funktion bin()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#bin)**
>
> Konvertiert eine Ganzzahl in eine binäre Zeichenkette, der „0b“ vorangestellt ist. Das Ergebnis ist ein gültiger Python-Ausdruck. Wenn x kein Python int-Objekt ist, muss es eine `__index__()` Methode definieren, die eine Ganzzahl zurückgibt.

## Einführung

Die Funktion `bin()` konvertiert eine Ganzzahl in ihre binäre Darstellung. Die resultierende Zeichenkette ist mit „0b“ präfixiert, um anzuzeigen, dass es sich um eine Binärzahl handelt.

### Beispiele

Hier sind einige Beispiele für die Verwendung von `bin()`:

```python
# Convert integers to binary
print(bin(2))
print(bin(7))
print(bin(1))
print(bin(10))
print(bin(100))
print(bin(1000))
```

```output
0b10
0b111
0b1
0b1010
0b1100100
0b1111101000
```

## Relevante Links

- [Blog: Python Datentypen](/blog/python-data-types)
- [Spickzettel: String-Formatierung](/cheatsheet/string-formatting)
- [int()](/builtin/int)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [format()](/builtin/format)

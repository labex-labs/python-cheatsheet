---
title: 'Python hex()-Funktion – Python Spickzettel'
description: 'Konvertiert eine Ganzzahl in einen hexadezimalen String in Kleinbuchstaben, vorangestellt mit „0x“. Wenn x kein Python-int-Objekt ist, muss es eine __index__()-Methode definieren, die eine Ganzzahl zurückgibt.'
---

# Python eingebaute Funktion hex()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#hex)**
>
> Konvertiert eine Ganzzahl in eine klein geschriebene hexadezimale Zeichenkette, die mit „0x“ vorangestellt ist. Wenn x kein Python int Objekt ist, muss es eine __index__() Methode definieren, die eine Ganzzahl zurückgibt.

## Einführung

Die `hex()` Funktion in Python ist eine eingebaute Funktion, die eine Ganzzahl in ihre entsprechende hexadezimale Darstellung umwandelt. Die resultierende Zeichenkette wird mit „0x“ vorangestellt, um anzuzeigen, dass es sich um einen hexadezimalen Wert handelt. Diese Funktion ist nützlich, wenn Sie mit hexadezimalen Zahlen arbeiten müssen, die in der Low-Level-Programmierung üblich sind, beispielsweise bei der Arbeit mit Speicheradressen oder Farbcodes.

## Beispiele

```python
hex(1)
hex(10)
hex(100)
hex(1000)
```

```output
'0x1'
'0xa'
'0x64'
'0x3e8'
```

## Relevante Links

- [bin()](/builtin/bin)
- [int()](/builtin/int)
- [oct()](/builtin/oct)
- [String Formatierung](/cheatsheet/string-formatting)
- [Python Datentypen](/blog/python-data-types)
- [format()](/builtin/format)

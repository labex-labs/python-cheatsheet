---
title: 'Python ord()-Funktion – Python Spickzettel'
description: 'Gibt bei einem String, der ein Unicode-Zeichen darstellt, die Ganzzahl des Unicode-Codepunkts dieses Zeichens zurück.'
---

# Python ord() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#ord)**
>
> Gibt bei einem String, der ein Unicode-Zeichen darstellt, eine ganze Zahl zurück, die den Unicode-Codepunkt dieses Zeichens darstellt.

## Einführung

Die Funktion `ord()` ist die Umkehrung von [chr()](/builtin/chr). Sie nimmt einen einzelnen Zeichen-String entgegen und gibt dessen Unicode-Codepunkt als ganze Zahl zurück.

### Beispiele

```python
# Den Unicode-Codepunkt eines Zeichens abrufen
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## Relevante Links

- [Spickzettel: Strings bearbeiten](/cheatsheet/manipulating-strings)
- [Blog: Python Datentypen](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

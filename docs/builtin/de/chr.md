---
title: 'Python chr()-Funktion – Python Spickzettel'
description: "Gibt den String zurück, der das Zeichen mit dem Unicode-Codepunkt i darstellt. chr(97) gibt 'a' zurück, chr(8364) gibt '€' zurück. Dies ist die Umkehrung von ord()."
---

# Python chr()-Funktion (eingebaut)

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#chr)**
>
> Gibt den String zurück, der ein Zeichen darstellt, dessen Unicode-Codepunkt die ganze Zahl i ist. Zum Beispiel gibt chr(97) den String 'a' zurück, während chr(8364) den String '€' zurückgibt. Dies ist die Umkehrung von ord().

## Einführung

Die `chr()`-Funktion in Python ist eine eingebaute Funktion, die eine ganze Zahl als Argument entgegennimmt und einen String zurückgibt, der das entsprechende Unicode-Zeichen darstellt.

Die an die `chr()`-Funktion übergebene ganze Zahl sollte im Bereich von 0 bis 65535 liegen, was dem Bereich gültiger Unicode-Zeichen entspricht.

```python
print(chr(97))
print(chr(65))
print(chr(120))
```

```output
a
A
x
```

Die `chr()`-Funktion ist die Umkehrung der `ord()`-Funktion, die ein einzelnes Zeichen als Argument entgegennimmt und die entsprechende ganze Zahl zurückgibt.

```python
print(ord('a'))
print(ord('A'))
print(ord('x'))
```

```output
97
65
120
```

Die `chr()`-Funktion kann nützlich sein, wenn man mit Text- und Zeichendaten arbeitet, insbesondere beim Umgang mit Unicode-Zeichen. Sie können sie beispielsweise verwenden, um eine ganze Zahl, die einen Unicode-Codepunkt darstellt, in das entsprechende Zeichen umzuwandeln, oder um einen String von Zeichen aus einem Bereich von ganzen Zahlen zu generieren.

## Relevante Links

- [ord()](/builtin/ord)
- [ascii()](/builtin/ascii)
- [Strings manipulieren](/cheatsheet/manipulating-strings)
- [Python Datentypen](/blog/python-data-types)

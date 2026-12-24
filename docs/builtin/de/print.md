---
title: 'Python print()-Funktion – Python Spickzettel'
description: 'Gibt Objekte im Textstrom aus, getrennt durch sep und gefolgt von end. sep, end, file und flush müssen, falls vorhanden, als Schlüsselwortargumente angegeben werden.'
---

# Python print()-Funktion (eingebaut)

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#print)**
>
> Druckt Objekte in den Textstrom Datei, getrennt durch sep und gefolgt von end. sep, end, file und flush, falls vorhanden, müssen als Schlüsselwortargumente angegeben werden.

## Einführung

Die Funktion `print()` schreibt den Wert des/der ihr übergebenen Argument(e). [...] sie verarbeitet mehrere Argumente, Gleitkomma-Größen und Zeichenketten. Zeichenketten werden ohne Anführungszeichen gedruckt, und zwischen den Elementen wird ein Leerzeichen eingefügt, sodass Sie Dinge schön formatieren können:

```python
print('Hello world!')
```

```output
Hello world!
```

```python
a = 1
print('Hello world!', a)
```

```output
Hello world! 1
```

## Das end-Schlüsselwort

Das Schlüsselwortargument `end` kann verwendet werden, um den Zeilenumbruch nach der Ausgabe zu vermeiden oder die Ausgabe mit einer anderen Zeichenkette zu beenden:

```python
phrase = ['printed', 'with', 'a', 'dash', 'in', 'between']
for word in phrase:
    print(word, end='-')
```

```output
printed-with-a-dash-in-between-
```

## Das sep-Schlüsselwort

Das Schlüsselwort `sep` gibt an, wie die Objekte getrennt werden sollen, wenn es mehr als eines gibt:

```python
print('cats', 'dogs', 'mice', sep=',')
```

```output
cats,dogs,mice
```

## Relevante Links

- [Cheat Sheet: String-Formatierung](/cheatsheet/string-formatting)
- [Cheat Sheet: Zeichenketten bearbeiten](/cheatsheet/manipulating-strings)
- [format()](/builtin/format)
- [input()](/builtin/input)
- [open()](/builtin/open)
- [str()](/builtin/str)
- [repr()](/builtin/repr)

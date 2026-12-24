---
title: 'Python bytes()-Funktion – Python Spickzettel'
description: 'Gibt ein neues „bytes“-Objekt zurück, eine unveränderliche Sequenz von Ganzzahlen im Bereich [...]. bytes ist eine unveränderliche Version von bytearray – sie hat dieselben nicht-mutierenden Methoden sowie dasselbe Indexierungs- und Slicing-Verhalten.'
---

# Python bytes() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#bytes)**
>
> Gibt ein neues „bytes“-Objekt zurück, das eine unveränderliche Sequenz von ganzen Zahlen im Bereich [...] ist. bytes ist eine unveränderliche Version von bytearray – es hat dieselben nicht-mutierenden Methoden und dasselbe Indexierungs- und Slicing-Verhalten.

## Einführung

In Python ist der Typ `bytes` eine unveränderliche Sequenz einzelner Bytes. Er repräsentiert eine Sequenz von ganzen Zahlen im Bereich von 0 bis 255, die zur Darstellung von Binärdaten wie Bildern, Audio oder anderen Dateitypen verwendet werden kann.

Sie können ein bytes-Objekt auf verschiedene Arten erstellen. Eine Möglichkeit besteht darin, den `bytes()`-Konstruktor zu verwenden und ihm einen String, ein bytearray-Objekt oder ein bytes-Objekt zu übergeben. Zum Beispiel:

```python
data = "Hello, World!"
bytes_obj = bytes(data, "utf-8")
print(bytes_obj)
```

```output
b'Hello, World!'
```

Eine andere Möglichkeit besteht darin, eine literale Notation zu verwenden, indem dem String das Präfix `b` oder `B` vorangestellt wird:

```python
data = b"Hello, World!"
print(data)
```

```output
b'Hello, World!'
```

## Relevante Links

- [bytearray()](/builtin/bytearray)
- [memoryview()](/builtin/memoryview)
- [Dateien lesen und schreiben](/cheatsheet/reading-and-writing-files)
- [Python Datentypen](/blog/python-data-types)

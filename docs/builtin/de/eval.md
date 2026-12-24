---
title: 'Python eval()-Funktion – Python Spickzettel'
description: 'Die Argumente sind ein String sowie optionale Globals und Locals. Falls angegeben, muss Globals ein Dictionary sein. Falls angegeben, kann Locals jedes Mapping-Objekt sein.'
---

# Die eingebaute Python-Funktion eval()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#eval)**
>
> Die Argumente sind ein String und optionale globals und locals. Wenn angegeben, muss globals ein Dictionary sein. Wenn angegeben, kann locals jedes Mapping-Objekt sein.

## Einführung

Die `eval()`-Funktion in Python ist eine eingebaute Funktion, die einen String als Python-Ausdruck analysiert und ihn auswertet. Sie kann verwendet werden, um beliebigen Python-Code aus einem String auszuführen, was sowohl mächtig als auch riskant sein kann. Sie wird oft in Situationen eingesetzt, in denen dynamisch generierte Ausdrücke ausgewertet werden müssen, sollte aber aufgrund potenzieller Sicherheitslücken mit Vorsicht verwendet werden.

## Beispiele

```python
eval('1 + 4')
```

```output
5
```

```python
eval('print("Hello World!")')
```

```output
Hello World!
```

```python
x = 10
eval('x == 10')
```

```output
True
```

Die `eval()`-Funktion kann auch zusammen mit der [print()](/builtin/print)-Funktion verwendet werden, um Ausgaben auf der Konsole anzuzeigen.

## Relevante Links

- [`compile()`](/builtin/compile)
- [`exec()`](/builtin/exec)
- [`globals()`](/builtin/globals)
- [`locals()`](/builtin/locals)
- [Debugging](/cheatsheet/debugging)

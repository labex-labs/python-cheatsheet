---
title: 'Python compile()-Funktion – Python Spickzettel'
description: 'Kompiliert die Quelle in ein Code- oder AST-Objekt. Code-Objekte können mit exec() oder eval() ausgeführt werden. Die Quelle kann ein normaler String, ein Byte-String oder ein AST-Objekt sein. Informationen zur Arbeit mit AST-Objekten finden Sie in der Dokumentation des ast-Moduls.'
---

# Python built-in Funktion compile()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#compile)**
>
> Kompiliert den Quellcode in ein Code- oder AST-Objekt. Code-Objekte können durch [exec()](/builtin/exec) oder [eval()](/builtin/eval) ausgeführt werden. source kann entweder ein normaler String, ein Byte-String oder ein AST-Objekt sein. Informationen zur Arbeit mit AST-Objekten finden Sie in der Dokumentation des ast-Moduls.

## Einführung

Die Funktion `compile()` in Python ist eine eingebaute Funktion, die verwendet wird, um einen String oder ein Abstract Syntax Tree (AST)-Objekt in ein Code-Objekt umzuwandeln. Dieses Code-Objekt kann dann von Funktionen wie [exec()](/builtin/exec) oder [eval()](/builtin/eval) ausgeführt werden.

## Beispiel

Hier ist ein grundlegendes Beispiel dafür, wie es funktioniert:

```python
code_string = """
def hello_world():
    print('Hello, world!')

hello_world()
"""

# Kompiliere den String in ein Code-Objekt
# Der Modus 'exec' wird für eine Abfolge von Anweisungen verwendet.
# Der Modus 'eval' ist für einen einzelnen Ausdruck.
# Der Modus 'single' ist für eine einzelne interaktive Anweisung.
code_object = compile(code_string, '<string>', 'exec')

# Führe das Code-Objekt aus
exec(code_object)
```

```output
Hello, world!
```

## Relevante Links

- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [exec()](/builtin/exec)
- [eval()](/builtin/eval)
- [breakpoint()](/builtin/breakpoint)

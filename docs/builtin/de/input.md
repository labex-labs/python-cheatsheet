---
title: 'Python input()-Funktion – Python Spickzettel'
description: "Wenn das Argument 'prompt' vorhanden ist, wird es ohne abschließenden Zeilenumbruch auf die Standardausgabe geschrieben. Die Funktion liest dann eine Zeile von der Eingabe, konvertiert sie in einen String (entfernt den abschließenden Zeilenumbruch) und gibt diesen zurück. Bei EOF wird ein EOFError ausgelöst."
---

# Python input() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#input)**
>
> Wenn das Argument `prompt` vorhanden ist, wird es ohne abschließenden Zeilenumbruch auf die Standardausgabe geschrieben. Die Funktion liest dann eine Zeile von der Eingabe, wandelt sie in einen String um (wobei ein abschließender Zeilenumbruch entfernt wird) und gibt diesen zurück. Wenn EOF gelesen wird, wird EOFError ausgelöst.

## Einführung

Die Funktion `input()` in Python ist eine eingebaute Funktion, die es einem Programm ermöglicht, eine Textzeile von der Tastatur des Benutzers einzulesen. Sie ist ein wesentliches Werkzeug für die Erstellung interaktiver Anwendungen, da sie die Ausführung des Programms pausiert und darauf wartet, dass der Benutzer eine Eingabe macht. Die Funktion kann auch eine Eingabeaufforderung anzeigen, um den Benutzer anzuleiten, was er eingeben soll.

## Beispiele

Diese Funktion nimmt die Eingabe des Benutzers entgegen und wandelt sie in einen String um:

```python
# nach dem Namen fragen
print('What is your name?')
my_name = input()
print('Hi, {}'.format(my_name))
```

```output
What is your name?
Martha
Hi, Martha
```

`input()` kann auch eine Standardnachricht festlegen, ohne `print()` zu verwenden:

```python
# Standardnachricht
my_name = input('What is your name? ')
print('Hi, {}'.format(my_name))
```

```output
What is your name? Martha
Hi, Martha
```

## Relevante Links

- [print()](/builtin/print)
- [str()](/builtin/str)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [String-Formatierung](/cheatsheet/string-formatting)
- [Strings bearbeiten](/cheatsheet/manipulating-strings)

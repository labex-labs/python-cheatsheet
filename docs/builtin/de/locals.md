---
title: 'Python locals()-Funktion – Python Spickzettel'
description: 'Aktualisiert und gibt ein Wörterbuch zurück, das die aktuelle lokale Symboltabelle darstellt. Freie Variablen werden von locals() zurückgegeben, wenn sie in Funktionsblöcken, aber nicht in Klassenblöcken aufgerufen werden. Beachten Sie, dass auf Modulebene locals() und globals() dasselbe Wörterbuch sind.'
---

# Python locals() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#locals)**
>
> Aktualisiert und gibt ein Wörterbuch zurück, das die aktuelle lokale Symboltabelle darstellt. Freie Variablen werden von locals() zurückgegeben, wenn es in Funktionsblöcken aufgerufen wird, aber nicht in Klassenblöcken. Beachten Sie, dass auf Modulebene locals() und [globals()](/builtin/globals) dasselbe Wörterbuch sind.

## Einführung

Die Funktion `locals()` gibt ein Wörterbuch zurück, das die aktuelle lokale Symboltabelle darstellt. Diese umfasst alle lokalen Variablen, Argumente und andere Objekte im aktuellen Gültigkeitsbereich (Scope).

Es ist ein nützliches Werkzeug zur Inspektion des lokalen Namensraums.

### Beispiel

```python
def my_function(arg1, arg2):
    local_var = "I am local"
    print(locals())

my_function("hello", "world")
```

```output
{'arg1': 'hello', 'arg2': 'world', 'local_var': 'I am local'}
```

## Relevante Links

- [Spickzettel: Debugging](/cheatsheet/debugging)
- [Spickzettel: Funktionen](/cheatsheet/functions)
- [Spickzettel: Dictionaries](/cheatsheet/dictionaries)
- [globals()](/builtin/globals)
- [dir()](/builtin/dir)

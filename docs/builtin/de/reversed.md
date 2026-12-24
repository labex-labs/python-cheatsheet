---
title: 'Python reversed()-Funktion – Python Spickzettel'
description: 'Gibt einen umgekehrten Iterator zurück. seq muss ein Objekt sein, das eine __reversed__()-Methode besitzt oder das Sequenzprotokoll unterstützt (__len__() und __getitem__() mit ganzzahligen Argumenten ab 0).'
---

# Python eingebaute Funktion reversed()

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#reversed)**
>
> Gibt einen umgekehrten Iterator zurück. seq muss ein Objekt sein, das eine __reversed__() Methode hat oder das Sequenzprotokoll unterstützt (die __len__() Methode und die __getitem__() Methode mit ganzzahligen Argumenten beginnend bei 0).

## Einführung

Die Funktion `reversed()` gibt einen umgekehrten Iterator zurück. Das bedeutet, sie kann verwendet werden, um eine Sequenz (wie eine [Liste](/builtin/list), ein [Tupel](/builtin/tuple) oder einen [String](/builtin/str)) in umgekehrter Reihenfolge zu durchlaufen. Sie modifiziert die ursprüngliche Sequenz nicht, sondern stellt einen neuen Iterator bereit, der Elemente vom Ende zum Anfang liefert.

### Beispiele

Um eine umgekehrte Liste zu erhalten, können Sie den Iterator in eine Liste umwandeln:

```python
my_list = [1, 2, 3, 4, 5]
reversed_list = list(reversed(my_list))
print(reversed_list)
```

```output
[5, 4, 3, 2, 1]
```

Sie können auch direkt in einer `for`-Schleife darüber iterieren:

```python
for char in reversed("hello"):
    print(char)
```

```output
o
l
l
e
h
```

Hier ist ein weiteres Beispiel, das das Iterator-Verhalten demonstriert:

```python
i = reversed([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
3
2
1
```

## Relevante Links

- [Spickzettel: Kontrollfluss (for-Schleifen)](/cheatsheet/control-flow)
- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [sorted()](/builtin/sorted)
- [len()](/builtin/len)
- [next()](/builtin/next)
- [list()](/builtin/list)
- [iter()](/builtin/iter)

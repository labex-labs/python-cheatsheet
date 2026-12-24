---
title: 'Python sum()-Funktion – Python Spickzettel'
description: 'Summiert den Startwert und die Elemente eines Iterierbaren von links nach rechts und gibt die Summe zurück. Die Elemente des Iterierbaren sind normalerweise Zahlen, und der Startwert darf kein String sein.'
---

# Python sum() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#func-sum)**
>
> Summen starten und die Elemente eines Iterierbaren von links nach rechts und geben die Gesamtsumme zurück. Die Elemente des Iterierbaren sind normalerweise Zahlen, und der Startwert darf keine Zeichenkette sein.

## Einführung

Die Funktion `sum()` berechnet die Summe aller Elemente in einem Iterierbaren (wie einer Liste oder einem Tupel). Sie können optional auch einen `start`-Wert angeben, der zur Gesamtsumme addiert wird.

### Beispiele

**Summieren einer Liste von Zahlen:**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Summieren mit einem Startwert:**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Relevante Links

- [Spickzettel: Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Spickzettel: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Datentypen](/blog/python-data-types)
- [Modul: itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

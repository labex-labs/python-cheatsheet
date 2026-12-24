---
title: 'Python divmod()-Funktion – Python Spickzettel'
description: 'Nimmt zwei (nicht-komplexe) Zahlen als Argumente und gibt ein Zahlenpaar zurück, bestehend aus Quotient und Rest bei Ganzzahldivision. Bei gemischten Operanden gelten die Regeln für binäre arithmetische Operatoren.'
---

# Python divmod() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#divmod)**
>
> Nimmt zwei (nicht-komplexe) Zahlen als Argumente entgegen und gibt ein Paar von Zahlen zurück, bestehend aus ihrem Quotienten und Rest bei Verwendung der Ganzzahldivision. Bei gemischten Operanden-Typen gelten die Regeln für binäre arithmetische Operatoren.

## Einführung

Die Funktion `divmod()` nimmt zwei Zahlen als Argumente entgegen und gibt ein Tupel zurück, das den Quotienten und den Rest ihrer Ganzzahldivision enthält. Es ist eine bequeme Möglichkeit, beide Ergebnisse in einem einzigen Aufruf zu erhalten.

### Beispiele

```python
# Quotient und Rest erhalten
quotient, remainder = divmod(10, 3)
print(quotient)
print(remainder)
print(divmod(2, 2))
print(divmod(10, 2))
print(divmod(7, 2))
```

```output
3
1
(1, 0)
(5, 0)
(3, 1)
```

## Relevante Links

- [Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Python Datentypen](/blog/python-data-types)
- [`int()`](/builtin/int)
- [`float()`](/builtin/float)
- [`tuple()`](/builtin/tuple)

---
title: 'Python filter()-Funktion – Python Spickzettel'
description: 'Erstellt einen Iterator aus den Elementen des Iterierbaren, für die die Funktion WAHR zurückgibt. Das Iterierbare kann eine Sequenz, ein Container mit Iterationsunterstützung oder ein Iterator sein. Ist die Funktion None, wird die Identitätsfunktion angenommen, d.h. alle Elemente des Iterierbaren, die falsch sind, werden entfernt.'
---

# Python filter()-Built-in-Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#filter)**
>
> Erstellt einen [Iterator](/builtin/iter) aus jenen Elementen des iterierbaren Objekts, für die die Funktion `True` zurückgibt. Das iterierbare Objekt kann eine Sequenz, ein Container, der Iteration unterstützt, oder ein [Iterator](/builtin/iter) sein. Wenn function `None` ist, wird die Identitätsfunktion angenommen, d.h. alle Elemente des iterierbaren Objekts, die falsch sind, werden entfernt.

## Einführung

Die `filter()`-Funktion in Python ist eine eingebaute Funktion, mit der Sie ein iterierbares Objekt verarbeiten und diejenigen Elemente extrahieren können, die eine bestimmte Bedingung erfüllen. Sie gibt einen [Iterator](/builtin/iter) mit den Elementen zurück, die die Kriterien erfüllen.

## Syntax

```python
filter(function, iterable)
```

- **function**: Die Funktion, die für jedes Element im iterierbaren Objekt ausgeführt werden soll. Sie sollte für jedes Element `True` oder `False` zurückgeben.
- **iterable**: Das zu filternde iterierbare Objekt, z. B. eine Liste, ein Tupel oder ein String.

## Beschreibung

Die `filter()`-Funktion erstellt einen Iterator aus jenen Elementen des iterierbaren Objekts, für die die Funktion `True` zurückgibt. Wenn die Funktion `None` ist, entfernt sie alle Elemente des iterierbaren Objekts, die falsch sind.

## Beispiel

```python
def is_even(num):
    return num % 2 == 0

numbers = [1, 2, 3, 4, 5, 6]
even_numbers = list(filter(is_even, numbers))
print(even_numbers)
```

```output
[2, 4, 6]
```

In diesem Beispiel wird die Funktion `is_even` definiert, um festzustellen, ob eine Zahl gerade ist oder nicht. Die `filter`-Methode nimmt `zwei Argumente` entgegen: das `erste Argument` ist die Funktion, die auf jedes Element der Liste angewendet wird, und das `zweite Argument` ist die zu filternde Liste. Die `filter`-Methode gibt einen [Iterator](/builtin/iter) zurück, der dann in eine Liste umgewandelt und in der Variablen `even_numbers` gespeichert wird. Die endgültige Ausgabe ist die Liste der geraden Zahlen aus der ursprünglichen Liste.

## Relevante Links

- [map()](/builtin/map): Wendet eine Funktion auf jedes Element eines iterierbaren Objekts an und gibt einen Iterator mit den Ergebnissen zurück.
- [iter()](/builtin/iter): Gibt ein Iterator-Objekt zurück.
- [List Comprehensions](/blog/python-comprehensions-step-by-step): Eine prägnante Methode zur Erstellung von Listen, die oft als Alternative zu `filter()` verwendet wird.
- [Comprehensions](/cheatsheet/comprehensions)
- [Funktionen](/cheatsheet/functions)
- [reduce()](/modules/functools-module#reduce)

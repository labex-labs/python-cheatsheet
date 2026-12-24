---
title: 'Python iter()-Funktion – Python Spickzettel'
description: 'Gibt ein Iterator-Objekt zurück. Das erste Argument wird je nach Vorhandensein des zweiten Arguments unterschiedlich interpretiert. Ohne zweites Argument muss das Objekt ein Sammlungsobjekt sein, das das iterierbare Protokoll unterstützt, oder es muss das Sequenzprotokoll unterstützen. Unterstützt es keines dieser Protokolle, wird ein TypeError ausgelöst.'
---

# Python iter() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#iter)**
>
> Gibt ein Iterator-Objekt zurück. Das erste Argument wird je nach Vorhandensein des zweiten Arguments sehr unterschiedlich interpretiert. Ohne ein zweites Argument muss object ein Sammlungsobjekt sein, das das Iterable-Protokoll unterstützt, oder es muss das Sequenzprotokoll unterstützen. Wenn es keines dieser Protokolle unterstützt, wird TypeError ausgelöst.

## Einführung

Die Funktion `iter()` gibt ein Iterator-Objekt zurück. Ein Iterator ist ein Objekt, über das iteriert (geschleift) werden kann. Er ist das, was `for`-Schleifen in Python antreibt.

Sie können `iter()` verwenden, um einen Iterator aus jedem iterierbaren Objekt wie einer Liste, einem Tupel oder einem String zu erhalten.

### Beispiele

**Einen Iterator aus einer Liste erhalten:**

```python
my_list = [1, 2, 3]
my_iter = iter(my_list)

print(next(my_iter))
print(next(my_iter))
print(next(my_iter))
```

```output
1
2
3
```

```python
i = iter([1, 2, 3])
print(i)
print(i.__next__())
print(i.__next__())
print(i.__next__())
```

```output
<list_iterator object at 0x7f93158badc0>
1
2
3
```

## Relevante Links

- [`next()`](/builtin/next)
- [Kontrollfluss](/cheatsheet/control-flow)
- [Listen und Tupel](/cheatsheet/lists-and-tuples)
- [`enumerate()`](/builtin/enumerate)
- [`zip()`](/builtin/zip)
- [`map()`](/builtin/map)
- [`filter()`](/builtin/filter)

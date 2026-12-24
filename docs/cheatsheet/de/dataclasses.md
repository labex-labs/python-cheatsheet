---
title: 'Python Dataclasses - Python Spickzettel'
description: 'Dataclasses sind Python-Klassen, die sich ideal zur Speicherung von Datenobjekten eignen. Dieses Modul bietet einen Decorator und Funktionen zur automatischen Ergänzung von generierten Spezialmethoden wie __init__() und __repr__() für benutzerdefinierte Klassen.'
labUrl: 'https://labex.io/de/labs/python-python-dataclasses-633652?course=python-cheatsheet'
---

# Python Dataclasses

`Dataclasses` sind Python-Klassen, die sich jedoch zur Speicherung von Datenobjekten eignen.
Dieses Modul stellt einen Decorator und Funktionen bereit, um automatisch generierte spezielle Methoden wie `__init__()` und `__repr__()` zu benutzerdefinierten Klassen hinzuzufügen.

## Features

1. Sie speichern Daten und repräsentieren einen bestimmten Datentyp. Bsp.: Eine Zahl. Für Personen, die mit ORMs vertraut sind, ist eine Model-Instanz ein Datenobjekt. Es repräsentiert eine bestimmte Art von Entität. Es enthält Attribute, die die Entität definieren oder repräsentieren.

2. Sie können mit anderen Objekten desselben Typs verglichen werden. Bsp.: Eine Zahl kann größer, kleiner oder gleich einer anderen Zahl sein.

Python 3.7 bietet den Decorator `dataclass`, der verwendet wird, um eine Klasse in eine Dataclass umzuwandeln.

```python
class Number:
    def __init__(self, val):
        self.val = val

obj = Number(2)
obj.val
```

```output
2
```

mit Dataclass

```python
# Dataclass: generiert automatisch __init__ und __repr__ Methoden
from dataclasses import dataclass

@dataclass  # Decorator wandelt Klasse in Dataclass um
class Number:
    val: int  # Typannotation erforderlich

obj = Number(2)  # __init__ wird automatisch erstellt
obj.val
```

```output
2
```

## Standardwerte

Es ist einfach, Standardwerte zu den Feldern Ihrer Datenklasse hinzuzufügen.

```python
# Dataclass mit Standardwerten: Felder mit Standardwerten müssen nach erforderlichen Feldern kommen
@dataclass
class Product:
    name: str        # Erforderliches Feld
    count: int = 0   # Optionales Feld mit Standardwert
    price: float = 0.0  # Optionales Feld mit Standardwert

obj = Product("Python")  # Nur Name erforderlich, andere verwenden Standardwerte
obj.name
```

```output
Python
```

```python
obj.count
```

```output
0
```

```python
obj.price
```

```output
0.0
```

:::quiz cheatsheet-dataclasses-1
In einer Dataclass, wo müssen Felder mit Standardwerten platziert werden?

- [ ] Vor Feldern ohne Standardwerte
- [x] Nach Feldern ohne Standardwerte
- [ ] Es spielt keine Rolle
- [ ] In einem separaten Abschnitt

In Dataclasses müssen Felder mit Standardwerten nach Feldern ohne Standardwerte kommen. Dies liegt daran, dass Python die Reihenfolge der erforderlichen vs. optionalen Parameter für die generierte `__init__` Methode kennen muss.
:::

## Typ-Hinweise (Type hints)

Es ist zwingend erforderlich, den Datentyp in der Dataclass zu definieren. Wenn Sie jedoch den Datentyp nicht angeben möchten, verwenden Sie `typing.Any`.

```python
from dataclasses import dataclass
from typing import Any

@dataclass
class WithoutExplicitTypes:
   name: Any
   value: Any = 42
```

## Relevante Links

- [OOP Basics](/cheatsheet/oop-basics)
- [Decorators](/cheatsheet/decorators)
- [Python Data Types Blog Post](/blog/python-data-types)
- [object()](/builtin/object)
- [repr()](/builtin/repr)
- [type()](/builtin/type)

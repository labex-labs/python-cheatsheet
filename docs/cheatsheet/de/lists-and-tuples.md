---
title: 'Python Listen und Tupel - Python Spickzettel'
description: "Eine Liste eignet sich zum Hinzufügen, Entfernen oder Ersetzen von Elementen, ein Tupel für eine feste Folge. Beide unterstützen Indexzugriff, Slicing und Entpacken."
labUrl: 'https://labex.io/de/labs/python-python-lists-and-tuples-633660?course=python-cheatsheet'
---

# Python Listen und Tupel

Eine Liste eignet sich zum Hinzufügen, Entfernen oder Ersetzen von Elementen, ein Tupel für eine feste Folge. Beide unterstützen Indexzugriff, Slicing und Entpacken.

| Aufgabe | Ausdruck | Ergebnis |
| --- | --- | --- |
| Letztes Element | `[1, 2, 3][-1]` | `3` |
| Erste zwei | `[1, 2, 3][:2]` | `[1, 2]` |
| Tupel umkehren | `(1, 2)[::-1]` | `(2, 1)` |
| Tupel mit einem Element | `(1,)` | `(1,)` |

```python
# Liste: geordnete Sammlung von Elementen, eingeschlossen in eckige Klammern
['John', 'Peter', 'Debora', 'Charles']
```

## Werte mit Indizes abrufen

```python
# Auf Listenelemente mit Index zugreifen (0-basiert, das erste Element hat Index 0)
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0]  # Gibt das erste Element zurück: 'table'
```

```output
'table'
```

```python
furniture[1]
```

```output
'chair'
```

```python
furniture[2]
```

```output
'rack'
```

```python
furniture[3]
```

```output
'shelf'
```

## Negative Indizes

```python
# Negativer Index: Greift auf Elemente vom Ende der Liste zu
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[-1]  # Gibt das letzte Element zurück: 'shelf'
```

```output
'shelf'
```

```python
furniture[-3]
```

```output
'chair'
```

```python
f'The {furniture[-1]} is bigger than the {furniture[-3]}'
```

```output
'The shelf is bigger than the chair'
```

:::quiz cheatsheet-lists-and-tuples-1
Was gibt `furniture[-1]` zurück, wenn `furniture = ['table', 'chair', 'rack', 'shelf']`?

- [ ] `'table'`
- [x] `'shelf'`
- [ ] `['shelf']`
- [ ] `IndexError`

Negative Indizes greifen auf Elemente vom Ende der Liste zu. `-1` bezieht sich auf das letzte Element, `-2` auf das vorletzte und so weiter.
:::

## Unterlisten mit Slices abrufen

```python
# Slicing: Unterliste mit der Syntax [start:ende] abrufen (ende ist exklusiv)
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0:4]  # Gibt Elemente von Index 0 bis 3 zurück (4 ausgeschlossen)
```

```output
['table', 'chair', 'rack', 'shelf']
```

```python
furniture[1:3]
```

```output
['chair', 'rack']
```

```python
furniture[0:-1]
```

```output
['table', 'chair', 'rack']
```

```python
# Slice vom Anfang: Startindex weglassen (standardmäßig 0)
furniture[:2]  # Gibt die ersten beiden Elemente zurück
```

```output
['table', 'chair']
```

```python
# Slice bis zum Ende: Endindex weglassen (standardmäßig Ende der Liste)
furniture[1:]  # Gibt alle Elemente ab Index 1 bis zum Ende zurück
```

```output
['chair', 'rack', 'shelf']
```

```python
furniture[:]
```

```output
['table', 'chair', 'rack', 'shelf']
```

Das Slicen der gesamten Liste führt zu einer Kopie:

```python
# Slicing erstellt eine Kopie: [:] erstellt eine flache Kopie der Liste
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]  # Erstellt eine Kopie, keine Referenz
spam2
```

```output
['cat', 'bat', 'rat', 'elephant']
```

```python
spam.append('dog')
spam
```

```output
['cat', 'bat', 'rat', 'elephant', 'dog']
```

```python
spam2
```

```output
['cat', 'bat', 'rat', 'elephant']
```

:::quiz cheatsheet-lists-and-tuples-2
Was erstellt `spam[:]`, wenn `spam` eine Liste ist?

- [ ] Eine Referenz auf dieselbe Liste
- [ ] Eine leere Liste
- [x] Eine flache Kopie der Liste
- [ ] Eine umgekehrte Liste

Das Slicen der gesamten Liste mit `[:]` erstellt eine flache Kopie. Das Ändern der Kopie wirkt sich nicht auf die ursprüngliche Liste aus.
:::

## Die Länge einer Liste mit len() ermitteln

```python
# len() gibt die Anzahl der Elemente in einer Liste zurück
furniture = ['table', 'chair', 'rack', 'shelf']
len(furniture)  # Gibt 4 zurück
```

```output
4
```

## Werte mit Indizes ändern

```python
# Listenelemente ändern, indem neuen Werten Indizes zugewiesen werden
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0] = 'desk'  # Erstes Element ersetzen
furniture
```

```output
['desk', 'chair', 'rack', 'shelf']
```

```python
furniture[2] = furniture[1]
furniture
```

```output
['desk', 'chair', 'chair', 'shelf']
```

```python
furniture[-1] = 'bed'
furniture
```

```output
['desk', 'chair', 'chair', 'bed']
```

## Konkatenation und Wiederholung

```python
# Listenkonkatenation: zwei Listen mit dem + Operator kombinieren
[1, 2, 3] + ['A', 'B', 'C']  # Gibt [1, 2, 3, 'A', 'B', 'C'] zurück
```

```output
[1, 2, 3, 'A', 'B', 'C']
```

```python
# Listenwiederholung: Liste mehrmals mit dem * Operator wiederholen
['X', 'Y', 'Z'] * 3  # Gibt ['X', 'Y', 'Z', 'X', 'Y', 'Z', 'X', 'Y', 'Z'] zurück
```

```output
['X', 'Y', 'Z', 'X', 'Y', 'Z', 'X', 'Y', 'Z']
```

```python
my_list = [1, 2, 3]
my_list = my_list + ['A', 'B', 'C']
my_list
```

```output
[1, 2, 3, 'A', 'B', 'C']
```

## Verwendung von for-Schleifen mit Listen

```python
# Über Listenelemente mit einer for-Schleife iterieren
furniture = ['table', 'chair', 'rack', 'shelf']

for item in furniture:  # Durch jedes Element iterieren
    print(item)
```

```output
table
chair
rack
shelf
```

## Den Index in einer Schleife mit enumerate() erhalten

```python
# enumerate() gibt sowohl Index als auch Wert in einer Schleife zurück
furniture = ['table', 'chair', 'rack', 'shelf']

for index, item in enumerate(furniture):  # Index und Element zusammen erhalten
    print(f'index: {index} - item: {item}')
```

```output
index: 0 - item: table
index: 1 - item: chair
index: 2 - item: rack
index: 3 - item: shelf
```

## Schleife über mehrere Listen mit zip()

```python
# zip() kombiniert mehrere Listen elementweise in einer Schleife
furniture = ['table', 'chair', 'rack', 'shelf']
price = [100, 50, 80, 40]

for item, amount in zip(furniture, price):  # Elemente aus beiden Listen paaren
    print(f'The {item} costs ${amount}')
```

```output
The table costs $100
The chair costs $50
The rack costs $80
The shelf costs $40
```

## Die Operatoren in und not in

```python
# in Operator: Prüfen, ob ein Element in einer Liste vorhanden ist
'rack' in ['table', 'chair', 'rack', 'shelf']  # Gibt True zurück
```

```output
True
```

```python
'bed' in ['table', 'chair', 'rack', 'shelf']
```

```output
False
```

```python
furniture = ['table', 'chair', 'rack', 'shelf']
'bed' not in furniture
```

```output
True
```

```python
'rack' not in furniture
```

```output
False
```

## Der Trick der Mehrfachzuweisung

Der Trick der Mehrfachzuweisung ist eine Abkürzung, mit der Sie mehrere Variablen mit den Werten in einer Liste in einer einzigen Codezeile zuweisen können. Anstatt also dies zu tun:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
table = furniture[0]
chair = furniture[1]
rack = furniture[2]
shelf = furniture[3]
```

Könnten Sie diese Codezeile eingeben:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
table, chair, rack, shelf = furniture

table
```

```output
'table'
```

```python
chair
```

```output
'chair'
```

```python
rack
```

```output
'rack'
```

```python
shelf
```

```output
'shelf'
```

Der Trick der Mehrfachzuweisung kann auch verwendet werden, um die Werte in zwei Variablen zu tauschen:

```python
a, b = 'table', 'chair'
a, b = b, a
print(a)
```

```output
chair
```

```python
print(b)
```

```output
table
```

## Die index Methode

Die `index`-Methode ermöglicht es Ihnen, den Index eines Wertes zu finden, indem Sie dessen Namen übergeben:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.index('chair')
```

```output
1
```

## Werte hinzufügen

### append()

`append` fügt ein Element am Ende einer `list` hinzu:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.append('bed')
furniture
```

```output
['table', 'chair', 'rack', 'shelf', 'bed']
```

:::quiz cheatsheet-lists-and-tuples-3
Was bewirkt die Methode `append()` bei einer Liste?

- [x] Fügt ein Element am Ende der Liste hinzu
- [ ] Fügt ein Element am Anfang der Liste hinzu
- [ ] Ersetzt das letzte Element
- [ ] Entfernt das letzte Element

Die Methode `append()` fügt ein einzelnes Element am Ende einer Liste hinzu. Um ein Element an einer bestimmten Position hinzuzufügen, verwenden Sie `insert()`.
:::

### insert()

`insert` fügt ein Element an einer gegebenen Position zu einer `list` hinzu:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.insert(1, 'bed')
furniture
```

```output
['table', 'bed', 'chair', 'rack', 'shelf']
```

## Werte entfernen

### del

`del` entfernt ein Element anhand des Index:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
del furniture[2]
furniture
```

```output
['table', 'chair', 'shelf']
```

```python
del furniture[2]
furniture
```

```output
['table', 'chair']
```

### remove()

`remove` entfernt ein Element anhand seines tatsächlichen Wertes:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.remove('chair')
furniture
```

```output
['table', 'rack', 'shelf']
```

> **Entfernen wiederholter Elemente**
>
> Wenn der Wert mehrmals in der Liste vorkommt, wird nur die erste Instanz des Wertes entfernt.

### pop()

Standardmäßig entfernt und gibt `pop` das letzte Element der Liste zurück. Sie können auch den Index des Elements als optionalen Parameter übergeben:

```python
animals = ['cat', 'bat', 'rat', 'elephant']

animals.pop()
```

```output
'elephant'
```

```python
animals
```

```output
['cat', 'bat', 'rat']
```

```python
animals.pop(0)
```

```output
'cat'
```

```python
animals
```

```output
['bat', 'rat']
```

:::quiz cheatsheet-lists-and-tuples-4
Was bewirkt `pop()`, wenn es für eine Liste aufgerufen wird?

- [ ] Entfernt nur das letzte Element
- [x] Entfernt und gibt ein Element zurück (standardmäßig das letzte Element oder der angegebene Index)
- [ ] Gibt nur das letzte Element zurück, ohne es zu entfernen
- [ ] Entfernt alle Elemente aus der Liste

Die Methode `pop()` entfernt und gibt ein Element zurück. Standardmäßig entfernt sie das letzte Element, aber Sie können einen Index übergeben, um ein bestimmtes Element zu entfernen.
:::

## Werte mit sort() sortieren

```python
numbers = [2, 5, 3.14, 1, -7]
numbers.sort()
numbers
```

```output
[-7, 1, 2, 3.14, 5]
```

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.sort()
furniture
```

```output
['chair', 'rack', 'shelf', 'table']
```

Sie können auch `True` für das Schlüsselwortargument `reverse` übergeben, damit `sort()` die Werte in umgekehrter Reihenfolge sortiert:

```python
furniture.sort(reverse=True)
furniture
```

```output
['table', 'shelf', 'rack', 'chair']
```

Wenn Sie die Werte in regulärer alphabetischer Reihenfolge sortieren müssen, übergeben Sie `str.lower` für das Schlüsselwortargument `key` im `sort()`-Methodenaufruf:

```python
letters = ['a', 'z', 'A', 'Z']
letters.sort(key=str.lower)
letters
```

```output
['a', 'A', 'z', 'Z']
```

Sie können die eingebaute Funktion `sorted` verwenden, um eine neue Liste zurückzugeben:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
sorted(furniture)
```

```output
['chair', 'rack', 'shelf', 'table']
```

## Der Tupel-Datentyp

> **[Tupel vs Listen](https://stackoverflow.com/questions/1708510/list-vs-tuple-when-to-use-each)**
>
> Der Hauptunterschied zwischen Tupeln und Listen besteht darin, dass `Tupel` *unveränderliche* Objekte sind, während `Listen` *veränderliche* Objekte sind. Das bedeutet, dass Tupel nicht geändert werden können, während Listen modifiziert werden können. Tupel sind speichereffizienter als Listen.

```python
furniture = ('table', 'chair', 'rack', 'shelf')

furniture[0]
```

```output
'table'
```

```python
furniture[1:3]
```

```output
('chair', 'rack')
```

```python
len(furniture)
```

```output
4
```

Die Hauptunterschiede zwischen Tupeln und Listen bestehen darin, dass Tupel, ähnlich wie Strings, unveränderlich sind.

## Konvertierung zwischen list() und tuple()

```python
tuple(['cat', 'dog', 5])
```

```output
('cat', 'dog', 5)
```

```python
list(('cat', 'dog', 5))
```

```output
['cat', 'dog', 5]
```

```python
list('hello')
```

```output
['h', 'e', 'l', 'l', 'o']
```

:::quiz cheatsheet-lists-and-tuples-5
Was ist der Hauptunterschied zwischen Listen und Tupeln in Python?

- [ ] Listen können nur Zahlen enthalten, Tupel können alles enthalten
- [ ] Tupel sind schneller zu erstellen
- [x] Listen sind veränderlich (können geändert werden), Tupel sind unveränderlich (können nicht geändert werden)
- [ ] Listen verwenden eckige Klammern, Tupel verwenden geschweifte Klammern

Listen sind veränderlich, was bedeutet, dass Sie sie nach der Erstellung ändern können. Tupel sind unveränderlich, was bedeutet, dass sie nach der Erstellung nicht geändert werden können. Beide können beliebige Datentypen enthalten.
:::

## Relevante Links

- [Python Data Types: A Visual Guide for Beginners](/blog/python-data-types)
- [Python Comprehensions Step-by-Step](/blog/python-comprehensions-step-by-step)
- [Python Comprehensions](/cheatsheet/comprehensions)
- [The itertools Module](/modules/itertools-module)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [len()](/builtin/len)

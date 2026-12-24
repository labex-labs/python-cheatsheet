---
title: 'Python Grundlagen - Python Spickzettel'
description: 'Lernen Sie die Python-Grundlagen mit unserem umfassenden Leitfaden zu Operatoren, Datentypen, Variablen, Funktionen und mehr. Perfekt für Anfänger, die die Grundlagen der Python-Programmierung erlernen.'
labUrl: 'https://labex.io/de/labs/python-python-basics-633647?course=python-cheatsheet'
---

# Python Grundlagen

Wir alle müssen irgendwo anfangen, also wie wäre es hier. Dieser Leitfaden behandelt die grundlegenden Python-Basics, einschließlich Operatoren, Datentypen, Variablen und Kernfunktionen.

> **Übersicht der Python-Grundlagen**
>
> Die Kern-Python-Grundlagen, die jeder Anfänger kennen sollte:
>
> - Variablen und grundlegende Typen
> - Operatoren und Ausdrücke
> - Strings und gängige Methoden
> - Listen, Tupel und Dictionaries
> - Grundlegende Kontrollstrukturen (if, for, while)
> - Einfache Funktionen

## Mathematische Operatoren

Potenzen haben Vorrang vor Multiplikation, Division, Ganzzahldivision und Modulo. Addition und Subtraktion folgen zuletzt. Mit Klammern lässt sich die Reihenfolge ändern.

| Operatoren | Operation        | Beispiel        |
| ---------- | ---------------- | --------------- |
| \*\*       | Potenzierung     | `2 ** 3 → 8`    |
| %          | Modulo/Rest      | `22 % 8 → 6`    |
| //         | Ganzzahldivision | `-7 // 2 → -4`   |
| /          | Division         | `22 / 8 → 2.75` |
| \*         | Multiplikation   | `3 * 3 → 9`     |
| -          | Subtraktion      | `5 - 2 → 3`     |
| +          | Addition         | `2 + 2 → 4`     |

Beispiele für Ausdrücke:

```python
# Multiplikation hat eine höhere Priorität als Addition
# Dies wird ausgewertet als: 2 + (3 * 6) = 2 + 18 = 20
2 + 3 * 6
```

```output
20
```

```python
# Klammern überschreiben die Operatorrangfolge
# Dies wird ausgewertet als: 5 * 6 = 30
(2 + 3) * 6
```

```output
30
```

```python
2 ** 8
```

```output
256
```

```python
23 // 7
```

```output
3
```

```python
23 % 7
```

```output
2
```

```python
(5 - 1) * ((7 + 1) / (3 - 1))
```

```output
16.0
```

:::quiz cheatsheet-basics-1
Was ist das Ergebnis dieses Python-Ausdrucks?

```python
4 + 2 * 3
```

- [x] 10
- [ ] 18
- [ ] 12
- [ ] 20

Multiplikation hat eine höhere Priorität als Addition, daher wird dies ausgewertet als: 4 + (2 \* 3) = 4 + 6 = 10
:::

## Augmented Assignment Operatoren

| Operator    | Entsprechung     |
| ----------- | ---------------- |
| `var += 1`  | `var = var + 1`  |
| `var -= 1`  | `var = var - 1`  |
| `var *= 1`  | `var = var * 1`  |
| `var /= 1`  | `var = var / 1`  |
| `var //= 1` | `var = var // 1` |
| `var %= 1`  | `var = var % 1`  |
| `var **= 1` | `var = var ** 1` |

Beispiele:

```python
# Augmented Assignment: entspricht greeting = greeting + ' world!'
greeting = 'Hello'
greeting += ' world!'
greeting
```

```output
'Hello world!'
```

```python
# Erhöhe eine Zahl um 1
number = 1
number += 1
number
```

```output
2
```

```python
# Liste replizieren: entspricht my_list = my_list * 3
my_list = ['item']
my_list *= 3
my_list
```

```output
['item', 'item', 'item']
```

:::quiz cheatsheet-basics-2
Was ist der Wert von `x` nach Ausführung dieses Codes?

```python
x = 5
x += 3
```

- [ ] 3
- [x] 8
- [ ] 5
- [ ] 15

Der Augmented Assignment Operator `+=` entspricht `x = x + 3`. Also beginnt `x` bei 5 und wird dann zu 5 + 3 = 8.
:::

## Walrus Operator

Der Walrus Operator ermöglicht die Zuweisung von Variablen innerhalb eines Ausdrucks, während gleichzeitig der Wert der Variablen zurückgegeben wird.

Beispiel:

```python
# Walrus Operator weist zu und gibt Wert in einem Ausdruck zurück
# my_var wird "Hello World!" zugewiesen und dann gedruckt
print(my_var:="Hello World!")
```

```output
Hello World!
```

```python
my_var="Yes"
print(my_var)
```

```output
Yes
```

```python
print(my_var:="Hello")
```

```output
Hello
```

Der _Walrus Operator_, oder **Assignment Expression Operator**, wurde erstmals 2018 durch [PEP 572](https://peps.python.org/pep-0572/) eingeführt und dann offiziell mit **Python 3.8** im Oktober 2019 veröffentlicht.

> **Syntax Semantik & Beispiele**
>
> Das [PEP 572](https://peps.python.org/pep-0572/) liefert die Syntax, Semantik und Beispiele für den Walrus Operator.

## Datentypen

Das Verständnis von Datentypen ist eine der wichtigsten Grundlagen in Python. Python verfügt über neun grundlegende eingebaute Datentypen, die fast alles abdecken, was Sie benötigen:

| Datentyp                                                   | Beispiele                                | Beschreibung                                |
| ---------------------------------------------------------- | ---------------------------------------- | ------------------------------------------- |
| **Zahlen**                                                 |                                          |                                             |
| [`int`](/builtin/int)         | `-2, -1, 0, 1, 2, 3, 4, 5`               | Ganze Zahlen (Integer)                      |
| [`float`](/builtin/float)     | `-1.25, -1.0, -0.5, 0.0, 0.5, 1.0, 1.25` | Zahlen mit Dezimalpunkten                   |
| [`complex`](/builtin/complex) | `2+3j, complex(1, 4)`                    | Zahlen mit Real- und Imaginärteil           |
| **Text**                                                   |                                          |                                             |
| [`str`](/builtin/str)         | `'a', 'Hello!', "Python"`                | Text und Zeichen                            |
| **Boolesch**                                               |                                          |                                             |
| [`bool`](/builtin/bool)       | `True, False`                            | Wahr- oder Falschwerte                      |
| **None**                                                   |                                          |                                             |
| `NoneType`                                                 | `None`                                   | Repräsentiert "kein Wert" oder "nichts"     |
| **Sammlungen**                                             |                                          |                                             |
| [`list`](/builtin/list)       | `[1, 2, 3], ['a', 'b', 'c']`             | Geordnete, veränderbare Sammlungen          |
| [`dict`](/builtin/dict)       | `{'name': 'Alice', 'age': 30}`           | Schlüssel-Wert-Paare                        |
| [`tuple`](/builtin/tuple)     | `(1, 2, 3), ('a', 'b')`                  | Geordnete, unveränderbare Sammlungen        |
| [`set`](/builtin/set)         | `{1, 2, 3}, {'a', 'b', 'c'}`             | Ungeordnete Sammlungen eindeutiger Elemente |

### Kurze Beispiele

```python
# Zahlen
age = 25                    # int
price = 19.99              # float
coordinate = 2 + 3j        # complex

# Text
name = "Alice"             # str

# Boolesch
is_student = True          # bool

# None
result = None              # NoneType

# Sammlungen
scores = [85, 92, 78]      # list
person = {'name': 'Bob', 'age': 30}  # dict
coordinates = (10, 20)     # tuple
unique_ids = {1, 2, 3}     # set
```

Für einen umfassenden Leitfaden mit visuellen Beispielen und detaillierten Erklärungen, wann jeder Typ verwendet werden sollte, siehe: [Python Datentypen: Ein visueller Leitfaden für Anfänger](/blog/python-data-types).

## Konkatenation und Replikation

String-Konkatenation:

```python
# String-Konkatenation: benachbarte Strings werden automatisch zusammengefügt
'Alice' 'Bob'
```

```output
'AliceBob'
```

String-Replikation:

```python
# String-Replikation: String mehrmals wiederholen
'Alice' * 5
```

```output
'AliceAliceAliceAliceAlice'
```

## Variablen

Variablen sind ein grundlegender Bestandteil der Python-Basics. Sie können einer Variablen einen beliebigen Namen geben, solange sie die folgenden Regeln befolgt:

1. Sie kann nur ein Wort sein.

```python
# schlecht
my variable = 'Hello'

# gut
var = 'Hello'
```

2. Sie darf nur Buchstaben, Zahlen und das Unterstrichzeichen (`_`) enthalten.

```python
# schlecht
%$@variable = 'Hello'

# gut
my_var = 'Hello'

# gut
my_var_2 = 'Hello'
```

3. Sie darf nicht mit einer Zahl beginnen.

```python
# das funktioniert nicht
23_var = 'hello'
```

4. Ein Variablenname, der mit einem Unterstrich (`_`) beginnt, gilt als "unbrauchbar".

```python
# _spam sollte im Code nicht wiederverwendet werden
_spam = 'Hello'
```

:::quiz cheatsheet-basics-3
Welche der folgenden Bezeichnungen ist in Python-Grundlagen ein gültiger Variablenname?

- [ ] `3value`
- [ ] `user-name`
- [x] `user_name`
- [ ] `for`

`user_name` ist ein gültiger Variablenname, da er nur Buchstaben, Zahlen und Unterstriche verwendet und nicht mit einer Zahl beginnt.
:::

## Kommentare

Inline-Kommentar:

```python
# Dies ist ein Kommentar
```

Mehrzeiliger Kommentar:

```python
# Dies ist ein
# mehrzeiliger Kommentar
```

Code mit einem Kommentar:

```python
a = 1  # Initialisierung
```

Beachten Sie die zwei Leerzeichen vor dem Kommentar.

Funktions-Docstring:

```python
def foo():
    """
    Dies ist ein Funktions-Docstring
    Sie können auch verwenden:
    ''' Funktions-Docstring '''
    """
```

## Die print() Funktion

Die Funktion `print()` ist eine der ersten Python-Grundlagen, die Sie lernen werden. Sie schreibt den Wert des/der ihr übergebenen Argument(e). [...] sie verarbeitet mehrere Argumente, Gleitkommazahlen und Strings. Strings werden ohne Anführungszeichen gedruckt, und zwischen den Elementen wird ein Leerzeichen eingefügt, sodass Sie Dinge schön formatieren können:

```python
print('Hello world!')
```

```output
Hello world!
```

```python
a = 1
print('Hello world!', a)
```

```output
Hello world! 1
```

### Das end Schlüsselwort

Das Schlüsselwortargument `end` kann verwendet werden, um den Zeilenumbruch nach der Ausgabe zu vermeiden oder die Ausgabe mit einem anderen String zu beenden:

```python
# Verwenden Sie den end-Parameter, um zu ändern, was nach jeder print-Anweisung kommt
phrase = ['printed', 'with', 'a', 'dash', 'in', 'between']
for word in phrase:
    print(word, end='-')  # Verwenden Sie '-' anstelle eines Zeilenumbruchs
```

```output
printed-with-a-dash-in-between-
```

### Das sep Schlüsselwort

Das Schlüsselwort `sep` gibt an, wie die Objekte getrennt werden sollen, wenn es mehr als eines gibt:

```python
# Verwenden Sie den sep-Parameter, um den Separator zwischen mehreren Argumenten festzulegen
print('cats', 'dogs', 'mice', sep=',')  # Komma-getrennte Ausgabe
```

```output
cats,dogs,mice
```

## Die input() Funktion

Diese Funktion nimmt die Eingabe des Benutzers entgegen und wandelt sie in einen String um:

```python
# input() liest Benutzereingaben und gibt sie als String zurück
print('What is your name?')   # nach dem Namen fragen
my_name = input()  # Warten, bis der Benutzer tippt und Enter drückt
print('Hi, {}'.format(my_name))
```

```output
What is your name?
Martha
Hi, Martha
```

`input()` kann auch eine Standardnachricht festlegen, ohne `print()` zu verwenden:

```python
my_name = input('What is your name? ')  # Standardnachricht
print('Hi, {}'.format(my_name))
```

```output
What is your name? Martha
Hi, Martha
```

Es ist auch möglich, formatierte Strings zu verwenden, um die Verwendung von .format zu vermeiden:

```python
# input() kann eine Eingabeaufforderungsnachricht direkt anzeigen
my_name = input('What is your name? ')  # Eingabeaufforderung und Lesen in einem Aufruf
print(f'Hi, {my_name}')  # f-String für String-Formatierung
```

```output
What is your name? Martha
Hi, Martha
```

:::quiz cheatsheet-basics-4
Welchen Typ gibt `input()` in Python-Grundlagen zurück?

- [ ] int
- [x] str
- [ ] float
- [ ] Hängt von der Benutzereingabe ab

Die Funktion `input()` gibt immer einen String zurück, unabhängig davon, was der Benutzer eingibt. Sie müssen ihn bei Bedarf in andere Typen umwandeln.
:::

## Die len() Funktion

Ergibt den ganzzahligen Wert der Anzahl der Zeichen in einem String, einer Liste, einem Dictionary usw.:

```python
# len() gibt die Anzahl der Zeichen in einem String zurück
len('hello')  # Gibt 5 zurück
```

```output
5
```

```python
# len() gibt die Anzahl der Elemente in einer Liste zurück
len(['cat', 3, 'dog'])  # Gibt 3 zurück (drei Elemente)
```

```output
3
```

> **Test auf Leere**
>
> Der Test auf die Leere von Strings, Listen, Dictionaries usw. sollte nicht
> `len` verwenden, sondern die direkte boolesche Auswertung bevorzugen.

Testbeispiel für Leere:

```python
a = [1, 2, 3]

# schlecht: unnötige len()-Prüfung
if len(a) > 0:  # ergibt True
    print("the list is not empty!")
```

```output
the list is not empty!
```

```python
# gut: direkte boolesche Auswertung (Pythonischer Weg)
if a:  # ergibt True, wenn die Liste nicht leer ist
    print("the list is not empty!")
```

```output
the list is not empty!
```

## Die str(), int() und float() Funktionen

Diese Funktionen ermöglichen es Ihnen, den Typ einer Variablen zu ändern. Sie können beispielsweise von einem `Integer` oder `Float` in einen `String` umwandeln:

```python
# Integer in String umwandeln
str(29)  # Gibt '29' zurück
```

```output
'29'
```

```python
str(-3.14)
```

```output
'-3.14'
```

Oder von einem `String` in einen `Integer` oder `Float`:

```python
# String in Integer umwandeln
int('11')  # Gibt 11 zurück
```

```output
11
```

```python
# String in Float umwandeln
float('3.14')  # Gibt 3.14 zurück
```

```output
3.14
```

:::quiz cheatsheet-basics-5
Was ist das Ergebnis dieses Python-Codes?

```python
result = int('42')
type(result)
```

- [ ] `str`
- [ ] `float`
- [x] `int`
- [ ] `NoneType`

Die Funktion `int()` konvertiert einen String in einen Integer. Daher gibt `int('42')` den Integer `42` zurück, und `type(42)` gibt `int` zurück.
:::

## Relevante Links

- [Python Datentypen: Ein visueller Leitfaden für Anfänger](/blog/python-data-types)
- [Python Comprehensions Schritt für Schritt](/blog/python-comprehensions-step-by-step)
- [Kontrollfluss](/cheatsheet/control-flow)
- [Funktionen](/cheatsheet/functions)
- [Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Dictionaries](/cheatsheet/dictionaries)
- [Sets](/cheatsheet/sets)
- [String-Formatierung](/cheatsheet/string-formatting)

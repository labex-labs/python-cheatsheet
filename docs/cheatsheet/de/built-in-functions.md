---
title: 'Python-Integrierte Funktionen - Python Spickzettel'
description: 'Der Python-Interpreter verfügt über eine Reihe von Funktionen und Typen, die standardmäßig immer verfügbar sind.'
labUrl: 'https://labex.io/de/labs/python-python-built-in-functions-633648?course=python-cheatsheet'
---

# Python Eingebaute Funktionen

Der Python-Interpreter verfügt über eine Reihe von Funktionen und Typen, die fest eingebaut sind und immer verfügbar sind.

## Python Eingebaute Funktionen

| Funktion                                                             | Beschreibung                                                                                                          |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [abs()](/builtin/abs)                   | Gibt den Absolutwert einer Zahl zurück.                                                                               |
| [aiter()](/builtin/aiter)               | Gibt einen asynchronen Iterator für ein asynchrones iterierbares Objekt zurück.                                       |
| [all()](/builtin/all)                   | Gibt True zurück, wenn alle Elemente des iterierbaren Objekts wahr sind.                                              |
| [any()](/builtin/any)                   | Gibt True zurück, wenn irgendein Element des iterierbaren Objekts wahr ist.                                           |
| [ascii()](/builtin/ascii)               | Gibt eine Zeichenkette mit einer darstellbaren Darstellung eines Objekts zurück.                                      |
| [bin()](/builtin/bin)                   | Konvertiert eine Ganzzahl in eine binäre Zeichenkette.                                                                |
| [bool()](/builtin/bool)                 | Gibt einen booleschen Wert zurück.                                                                                    |
| [breakpoint()](/builtin/breakpoint)     | Wirft Sie in den Debugger an der Aufrufstelle.                                                                        |
| [bytearray()](/builtin/bytearray)       | Gibt ein neues Array von Bytes zurück.                                                                                |
| [bytes()](/builtin/bytes)               | Gibt ein neues „bytes“-Objekt zurück.                                                                                 |
| [callable()](/builtin/callable)         | Gibt True zurück, wenn das Objektargument aufrufbar ist, andernfalls False.                                           |
| [chr()](/builtin/chr)                   | Gibt die Zeichenkette zurück, die ein Zeichen darstellt.                                                              |
| [classmethod()](/builtin/classmethod)   | Wandelt eine Methode in eine Klassenmethode um.                                                                       |
| [compile()](/builtin/compile)           | Kompiliert den Quellcode in ein Code- oder AST-Objekt.                                                                |
| [complex()](/builtin/complex)           | Gibt eine komplexe Zahl mit dem Wert real + imag\*1j zurück.                                                          |
| [delattr()](/builtin/delattr)           | Löscht das benannte Attribut, sofern das Objekt dies zulässt.                                                         |
| [dict()](/builtin/dict)                 | Erstellt ein neues Wörterbuch.                                                                                        |
| [dir()](/builtin/dir)                   | Gibt die Liste der Namen im aktuellen lokalen Gültigkeitsbereich zurück.                                              |
| [divmod()](/builtin/divmod)             | Gibt ein Zahlenpaar zurück, bestehend aus Quotient und Rest.                                                          |
| [enumerate()](/builtin/enumerate)       | Gibt ein enumerate-Objekt zurück.                                                                                     |
| [eval()](/builtin/eval)                 | Wertet einen Ausdruck aus und führt ihn aus.                                                                          |
| [exec()](/builtin/exec)                 | Diese Funktion unterstützt die dynamische Ausführung von Python-Code.                                                 |
| [filter()](/builtin/filter)             | Erstellt einen Iterator aus einem iterierbaren Objekt und gibt die Elemente zurück, für die die Funktion True ergibt. |
| [float()](/builtin/float)               | Gibt eine Gleitkommazahl aus einer Zahl oder Zeichenkette zurück.                                                     |
| [format()](/builtin/format)             | Konvertiert einen Wert in eine „formatierte“ Darstellung.                                                             |
| [frozenset()](/builtin/frozenset)       | Gibt ein neues frozenset-Objekt zurück.                                                                               |
| [getattr()](/builtin/getattr)           | Gibt den Wert des benannten Attributs des Objekts zurück.                                                             |
| [globals()](/builtin/globals)           | Gibt das Wörterbuch zurück, das den aktuellen Modul-Namensraum implementiert.                                         |
| [hasattr()](/builtin/hasattr)           | Gibt True zurück, wenn das Objekt das benannte Attribut besitzt.                                                      |
| [hash()](/builtin/hash)                 | Gibt den Hash-Wert des Objekts zurück.                                                                                |
| [help()](/builtin/help)                 | Ruft das eingebaute Hilfesystem auf.                                                                                  |
| [hex()](/builtin/hex)                   | Konvertiert eine Ganzzahl in eine kleingeschriebene hexadezimale Zeichenkette.                                        |
| [id()](/builtin/id)                     | Gibt die „Identität“ eines Objekts zurück.                                                                            |
| [input()](/builtin/input)               | Diese Funktion nimmt eine Eingabe entgegen und konvertiert sie in eine Zeichenkette.                                  |
| [int()](/builtin/int)                   | Gibt ein Ganzzahl-Objekt zurück, das aus einer Zahl oder Zeichenkette konstruiert wurde.                              |
| [isinstance()](/builtin/isinstance)     | Gibt True zurück, wenn das Objektargument eine Instanz eines Objekts ist.                                             |
| [issubclass()](/builtin/issubclass)     | Gibt True zurück, wenn Klasse eine Unterklasse von classinfo ist.                                                     |
| [iter()](/builtin/iter)                 | Gibt ein Iterator-Objekt zurück.                                                                                      |
| [len()](/builtin/len)                   | Gibt die Länge (die Anzahl der Elemente) eines Objekts zurück.                                                        |
| [list()](/builtin/list)                 | Ist eher ein veränderlicher Sequenztyp als eine Funktion.                                                             |
| [locals()](/builtin/locals)             | Aktualisiert und gibt ein Wörterbuch mit der aktuellen lokalen Symboltabelle zurück.                                  |
| [map()](/builtin/map)                   | Gibt einen Iterator zurück, der die Funktion auf jedes Element des iterierbaren Objekts anwendet.                     |
| [max()](/builtin/max)                   | Gibt das größte Element in einem iterierbaren Objekt zurück.                                                          |
| [min()](/builtin/min)                   | Gibt das kleinste Element in einem iterierbaren Objekt zurück.                                                        |
| [next()](/builtin/next)                 | Ruft das nächste Element aus dem Iterator ab.                                                                         |
| [object()](/builtin/object)             | Gibt ein neues, funktionsloses Objekt zurück.                                                                         |
| [oct()](/builtin/oct)                   | Konvertiert eine Ganzzahl in eine oktale Zeichenkette.                                                                |
| [open()](/builtin/open)                 | Öffnet eine Datei und gibt ein entsprechendes Datei-Objekt zurück.                                                    |
| [ord()](/builtin/ord)                   | Gibt eine Ganzzahl zurück, die den Unicode-Codepunkt eines Zeichens darstellt.                                        |
| [pow()](/builtin/pow)                   | Gibt Basis hoch exp zurück.                                                                                           |
| [print()](/builtin/print)               | Gibt Objekte auf den Textstrom aus.                                                                                   |
| [property()](/builtin/property)         | Gibt ein Eigenschaftsattribut zurück.                                                                                 |
| [repr()](/builtin/repr)                 | Gibt eine Zeichenkette zurück, die eine druckbare Darstellung eines Objekts enthält.                                  |
| [reversed()](/builtin/reversed)         | Gibt einen umgekehrten Iterator zurück.                                                                               |
| [round()](/builtin/round)               | Gibt die auf ndigits Nachkommastellen gerundete Zahl zurück.                                                          |
| [set()](/builtin/set)                   | Gibt ein neues Set-Objekt zurück.                                                                                     |
| [setattr()](/builtin/setattr)           | Dies ist das Gegenstück zu getattr().                                                                                 |
| [slice()](/builtin/slice)               | Gibt ein geschnittenes Objekt zurück, das einen Satz von Indizes darstellt.                                           |
| [sorted()](/builtin/sorted)             | Gibt eine neue sortierte Liste aus den Elementen des iterierbaren Objekts zurück.                                     |
| [staticmethod()](/builtin/staticmethod) | Wandelt eine Methode in eine statische Methode um.                                                                    |
| [str()](/builtin/str)                   | Gibt eine str-Version des Objekts zurück.                                                                             |
| [sum()](/builtin/sum)                   | Addiert start und die Elemente eines iterierbaren Objekts.                                                            |
| [super()](/builtin/super)               | Gibt ein Proxy-Objekt zurück, das Methodenaufrufe an einen Eltern- oder Geschwisterteil delegiert.                    |
| [tuple()](/builtin/tuple)               | Ist eher ein unveränderlicher Sequenztyp als eine Funktion.                                                           |
| [type()](/builtin/type)                 | Gibt den Typ eines Objekts zurück.                                                                                    |
| [vars()](/builtin/vars)                 | Gibt das dict-Attribut für jedes andere Objekt mit einem dict-Attribut zurück.                                        |
| [zip()](/builtin/zip)                   | Iteriert parallel über mehrere iterierbare Objekte.                                                                   |
| [**import**()](/builtin/import)         | Diese Funktion wird durch die import-Anweisung aufgerufen.                                                            |

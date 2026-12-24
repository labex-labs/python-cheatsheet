---
title: 'Python open()-Funktion – Python Spickzettel'
description: 'Öffnet eine Datei und gibt ein entsprechendes Datei-Objekt zurück. Wenn die Datei nicht geöffnet werden kann, wird ein OSError ausgelöst. Weitere Beispiele zur Verwendung dieser Funktion finden Sie unter Lesen und Schreiben von Dateien.'
---

# Python open() eingebaute Funktion

> **Aus der [Python 3 Dokumentation](https://docs.python.org/3/library/functions.html#open)**
>
> Öffnet eine Datei und gibt ein entsprechendes Datei-Objekt zurück. Wenn die Datei nicht geöffnet werden kann, wird ein OSError ausgelöst. Weitere Beispiele zur Verwendung dieser Funktion finden Sie unter [Dateien lesen und schreiben](/cheatsheet/file-directory-path).

## Einführung

Die `open()` Funktion in Python wird verwendet, um eine Datei zu öffnen und gibt ein Datei-Objekt zurück. Es ist der Standardweg, um mit Dateien auf Ihrem System zu interagieren. Sie können den Modus für das Öffnen der Datei angeben, z. B. Lesen, Schreiben oder Anhängen.

## Beispiele

```python
# Öffnet eine brandneue Datei (im 'x' Modus wird ein Fehler ausgelöst, wenn sie bereits existiert)
spam = open('spam.txt', mode='x')
spam.write('Meine erste Zeile\n\n')
spam.close()
```

```python
# Hängt an die Datei an und schließt sie danach automatisch
with open('spam.txt', mode='a') as spam:
    spam.write('Meine zweite Zeile')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
Meine erste Zeile

Meine zweite Zeile
```

## Relevante Links

- [Spickzettel: Dateien lesen und schreiben](/cheatsheet/reading-and-writing-files)
- [Spickzettel: Datei- & Verzeichnispfad](/cheatsheet/file-directory-path)
- [Spickzettel: Kontextmanager (with Anweisung)](/cheatsheet/context-manager)
- [Blog: Pathlib Grundlagen](/blog/python-pathlib-essentials)
- [Modul: os](/modules/os-module)
- [Modul: pathlib](/modules/pathlib-module)

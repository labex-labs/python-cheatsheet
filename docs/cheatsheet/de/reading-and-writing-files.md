---
title: 'Dateien lesen und schreiben - Python Spickzettel'
description: 'Zum Lesen/Schreiben in eine Datei in Python verwenden Sie die with-Anweisung, die die Datei nach Gebrauch automatisch schließt und die Ressourcen verwaltet.'
labUrl: 'https://labex.io/de/labs/python-python-reading-and-writing-files-633663?course=python-cheatsheet'
---

# Dateien lesen und schreiben

Für eine eingehendere Betrachtung der Manipulation von Datei- und Verzeichnispfaden siehe die Seite [Datei- und Verzeichnispfade](/cheatsheet/file-directory-path).

## Der Prozess des Datei lesens/schreibens

Um in Python in eine Datei zu lesen/schreiben, sollten Sie die `with`-Anweisung verwenden, die die Datei für Sie schließt, sobald Sie fertig sind, und die verfügbaren Ressourcen für Sie verwaltet.

## Dateien öffnen und lesen

Die Funktion `open` öffnet eine Datei und gibt ein entsprechendes Datei-Objekt zurück.

```python
# Datei mit 'with'-Anweisung lesen: schließt die Datei automatisch, wenn fertig
with open('/home/labex/project/hi.txt') as hello_file:
    hello_content = hello_file.read()  # Gesamten Dateiinhalt lesen

hello_content
```

```output
'Hello World!'
```

:::quiz cheatsheet-reading-and-writing-files-1
Was ist der Hauptvorteil der Verwendung der `with`-Anweisung beim Öffnen von Dateien?

- [x] Die Datei wird automatisch geschlossen, wenn sie fertig ist, auch wenn ein Fehler auftritt
- [ ] Dateien öffnen schneller
- [ ] Dateien können gleichzeitig im Lese- und Schreibmodus geöffnet werden
- [ ] Dateien werden automatisch komprimiert

Die `with`-Anweisung stellt sicher, dass die Datei automatisch geschlossen wird, wenn der Block verlassen wird, auch wenn eine Ausnahme auftritt. Dies hilft bei der ordnungsgemäßen Verwaltung der Ressourcen.
:::

Alternativ können Sie die Methode _readlines()_ verwenden, um eine Liste von String-Werten aus der Datei zu erhalten, einen String für jede Textzeile:

```python
# readlines()-Methode: gibt eine Liste von Strings zurück, einen pro Zeile
with open('sonnet29.txt') as sonnet_file:
    sonnet_file.readlines()  # Gibt Liste mit jeder Zeile als String zurück
```

```output
['When, in disgrace with fortune and men's eyes,\n',
 ' I all alone beweep my  outcast state,\n',
 "And trouble deaf heaven with my bootless cries,\n",
 "And look upon myself and curse my fate,']
```

Sie können auch zeilenweise durch die Datei iterieren:

```python
# Zeilenweise durch Datei iterieren (speichereffizient für große Dateien)
with open('sonnet29.txt') as sonnet_file:
    for line in sonnet_file:  # Datei-Objekt ist iterierbar
        print(line, end='')  # Ohne zusätzliche neue Zeile ausgeben
```

```output
When, in disgrace with fortune and men's eyes,
I all alone beweep my outcast state,
And trouble deaf heaven with my bootless cries,
And look upon myself and curse my fate,
```

## In Dateien schreiben

```python
# In Datei schreiben: 'w'-Modus überschreibt die vorhandene Datei
with open('bacon.txt', 'w') as bacon_file:  # 'w' = Schreibmodus
    bacon_file.write('Hello world!\n')  # Gibt die Anzahl der geschriebenen Zeichen zurück
```

```output
13
```

```python
# An Datei anhängen: 'a'-Modus hängt an die vorhandene Datei an
with open('bacon.txt', 'a') as bacon_file:  # 'a' = Anhängemodus
    bacon_file.write('Bacon is not a vegetable.')
```

```output
25
```

```python
with open('bacon.txt') as bacon_file:
    content = bacon_file.read()

print(content)
```

```output
Hello world!
Bacon is not a vegetable.
```

:::quiz cheatsheet-reading-and-writing-files-2
Was ist der Unterschied zwischen dem Öffnen einer Datei mit dem Modus `'w'` und dem Modus `'a'`?

- [ ] `'w'` ist zum Lesen, `'a'` ist zum Schreiben
- [x] `'w'` überschreibt die Datei, `'a'` hängt an die Datei an
- [ ] `'w'` ist für Windows, `'a'` ist für Apple
- [ ] Es gibt keinen Unterschied

Modus `'w'` öffnet die Datei zum Schreiben und überschreibt vorhandene Inhalte. Modus `'a'` öffnet die Datei zum Anhängen und fügt neue Inhalte am Ende der Datei hinzu.
:::

## Relevante Links

- [Datei- und Verzeichnispfade](/cheatsheet/file-directory-path)
- [JSON und YAML](/cheatsheet/json-yaml)
- [10 wesentliche Dateisystemoperationen, die jeder Entwickler kennen sollte](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [print()](/builtin/print)

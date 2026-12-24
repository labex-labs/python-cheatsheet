---
title: 'Python Context Manager - Python Spickzettel'
description: 'Obwohl Python-Kontextmanager weit verbreitet sind, verstehen nur wenige den Zweck hinter ihrer Verwendung. Diese Anweisungen, die häufig beim Lesen und Schreiben von Dateien verwendet werden, helfen der Anwendung, Systemressourcen zu schonen und die Ressourcenverwaltung zu verbessern, indem sichergestellt wird, dass bestimmte Ressourcen nur für bestimmte Prozesse genutzt werden.'
labUrl: 'https://labex.io/de/labs/python-python-context-manager-633650?course=python-cheatsheet'
---

# Python Context Manager

Obwohl Python-Kontextmanager weit verbreitet sind, verstehen nur wenige den Zweck hinter ihrer Verwendung. Diese Anweisungen, die üblicherweise beim Lesen und Schreiben von Dateien verwendet werden, helfen der Anwendung, Systemspeicher zu schonen und die Ressourcenverwaltung zu verbessern, indem sichergestellt wird, dass bestimmte Ressourcen nur für bestimmte Prozesse verwendet werden.

## Die with-Anweisung

Ein Kontextmanager ist ein Objekt, das benachrichtigt wird, wenn ein Kontext (ein Codeblock) beginnt und endet. Man verwendet ihn üblicherweise mit der `with`-Anweisung. Diese kümmert sich um die Benachrichtigung.

Zum Beispiel sind Datei-Objekte Kontextmanager. Wenn ein Kontext endet, wird das Datei-Objekt automatisch geschlossen:

```python
# Kontextmanager: kümmert sich automatisch um die Ressourcenbereinigung
# Die Datei wird automatisch geschlossen, wenn der 'with'-Block verlassen wird
with open(filename) as f:  # 'f' ist das Datei-Objekt
    file_contents = f.read()

# Die Datei ist hier automatisch geschlossen, auch wenn ein Fehler aufgetreten ist
```

:::quiz cheatsheet-context-manager-1
Was ist der Hauptvorteil der Verwendung eines Kontextmanagers (der `with`-Anweisung)?

- [x] Automatische Bereinigung von Ressourcen, auch wenn ein Fehler auftritt
- [ ] Lässt Code schneller ausführen
- [ ] Ermöglicht das gleichzeitige Öffnen mehrerer Dateien
- [ ] Verhindert alle Fehler

Kontextmanager stellen sicher, dass Ressourcen (wie Dateien) ordnungsgemäß bereinigt werden, wenn der Block verlassen wird, auch wenn eine Ausnahme auftritt. Dies verhindert Ressourcenlecks und Datenverlust.
:::

Alles, was die Ausführung des Blocks beendet, führt dazu, dass die Exit-Methode des Kontextmanagers aufgerufen wird. Dies schließt Ausnahmen ein und kann nützlich sein, wenn ein Fehler dazu führt, dass Sie vorzeitig eine geöffnete Datei oder Verbindung verlassen. Ein Skript zu beenden, ohne Dateien/Verbindungen ordnungsgemäß zu schließen, ist eine schlechte Idee, die zu Datenverlust oder anderen Problemen führen kann. Durch die Verwendung eines Kontextmanagers können Sie sicherstellen, dass Vorkehrungen immer getroffen werden, um auf diese Weise Schäden oder Verluste zu verhindern.

## Schreiben Ihres eigenen Kontextmanagers

Es ist auch möglich, einen Kontextmanager mithilfe der Generator-Syntax dank des Decorators `contextlib.contextmanager` zu schreiben:

```python
# Funktionsbasierter Kontextmanager unter Verwendung des contextlib-Decorators
import contextlib
@contextlib.contextmanager
def context_manager(num):
    print('Enter')  # Code vor yield wird bei __enter__ ausgeführt
    try:
        yield num + 1   # Der übergebene Wert wird zur 'cm'-Variable
    finally:
        print('Exit')    # Code nach yield wird bei __exit__ ausgeführt

with context_manager(2) as cm:  # cm empfängt den übergebenen Wert (3)
    print('Right in the middle with cm = {}'.format(cm))
```

```output
Enter
Right in the middle with cm = 3
Exit
```

## Klassenbasierter Kontextmanager

Sie können einen klassenbasierten Kontextmanager definieren. Die Schlüsselmethoden sind `__enter__` und `__exit__`

```python
# Klassenbasierter Kontextmanager: Implementieren Sie die Methoden __enter__ und __exit__
class ContextManager:
    def __enter__(self, *args, **kwargs):  # Wird beim Betreten des 'with'-Blocks aufgerufen
        print("--enter--")
        return self  # Kann ein Objekt zurückgeben, das als 'as'-Variable verwendet wird

    def __exit__(self, *args):  # Wird beim Verlassen des 'with'-Blocks aufgerufen
        print("--exit--")

with ContextManager():  # Ruft __enter__ auf, dann __exit__, wenn fertig
    print("test")
```

```output
--enter--
test
--exit--
```

:::quiz cheatsheet-context-manager-2
Welche Methoden muss eine Klasse implementieren, um als Kontextmanager verwendet werden zu können?

- [ ] `__init__` und `__del__`
- [x] `__enter__` und `__exit__`
- [ ] `open` und `close`
- [ ] `start` und `stop`

Ein klassenbasierter Kontextmanager muss `__enter__` (aufgerufen beim Betreten des `with`-Blocks) und `__exit__` (aufgerufen beim Verlassen des Blocks) implementieren.
:::

## Relevante Links

- [Lesen und Schreiben von Dateien](/cheatsheet/reading-and-writing-files)
- [Fehlerbehandlung](/cheatsheet/exception-handling)
- [Decorators](/cheatsheet/decorators)
- [10 wesentliche Dateisystemoperationen, die jeder Entwickler kennen sollte](/blog/python-pathlib-essentials)
- [open()](/builtin/open)

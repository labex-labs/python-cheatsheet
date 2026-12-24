---
title: "Python urllib.request Modul - Python Spickzettel"
description: "Das `urllib.request`-Modul erlaubt dir, Daten von URLs mit der Python-Standardbibliothek abzurufen."
---

# Python urllib.request Modul

Das `urllib.request`-Modul erlaubt dir, Daten von URLs mit der Python-Standardbibliothek abzurufen.

```python
from urllib import request
```

Für viele Projekte sind Drittanbieterbibliotheken wie Requests bequemer. Verwende `urllib.request`, wenn du eine Lösung nur mit der Standardbibliothek möchtest.

## Eine URL öffnen

`urlopen` gibt ein Antwortobjekt zurück.

```python
from urllib import request

response = request.urlopen('data:text/plain,Hello%20Python')
print(response.headers.get_content_type())
```

```output
text/plain
```

## Antwortdaten lesen

Antwortinhalte werden als Bytes zurückgegeben.

```python
from urllib import request

response = request.urlopen('data:text/plain,Hello%20Python')
content = response.read()
print(type(content).__name__)
print(content.decode('utf-8'))
```

```output
bytes
Hello Python
```

## Ein Timeout hinzufügen

Wenn du echte Netzwerk-URLs öffnest, setze ein Timeout, damit dein Programm nicht ewig wartet.

```python
from urllib import request

response = request.urlopen('data:text/plain,ok', timeout=5)
print(response.read().decode('utf-8'))
```

```output
ok
```

> **WARNING**
>
> Netzwerkaufrufe können aus vielen Gründen fehlschlagen. Behandle Ausnahmen wie `urllib.error.URLError` und sei vorsichtig beim Abrufen nicht vertrauenswürdiger URLs.

## Relevante Links

- [Modul: json](/modules/json-module)
- [Spickzettel: Fehlerbehandlung](/cheatsheet/exception-handling)
- [Spickzettel: Lesen und Schreiben von Dateien](/cheatsheet/reading-and-writing-files)

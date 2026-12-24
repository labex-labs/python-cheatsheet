---
title: 'Python Virtuelle Umgebungen - Python Spickzettel'
description: 'Virtuelle Umgebungen dienen dazu, Python-Code in gekapselten Umgebungen zu testen und die Basis-Python-Installation nicht mit Bibliotheken zu füllen, die nur für ein einziges Projekt benötigt werden.'
labUrl: 'https://labex.io/de/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# Virtuelle Umgebung

Die Verwendung einer virtuellen Umgebung dient dazu, Python-Code in gekapselten Umgebungen zu testen und zu vermeiden, dass die Basis-Python-Installation mit Bibliotheken gefüllt wird, die wir möglicherweise nur für ein einziges Projekt verwenden.

## venv

`venv` ist das Standardbibliotheksmodul zur Erstellung virtueller Umgebungen in Python 3.3+. Es ist in Python integriert, sodass keine Installation erforderlich ist.

1. Virtuelle Umgebung erstellen

```bash
python -m venv venv
```

Oder auf einigen Systemen:

```bash
python3 -m venv venv
```

Dadurch wird ein `venv`-Verzeichnis in Ihrem aktuellen Ordner erstellt, das die virtuelle Umgebung enthält.

:::quiz cheatsheet-virtual-environments-1
Welcher Befehl wird verwendet, um eine virtuelle Umgebung mit `venv` zu erstellen?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

Der Befehl `python -m venv venv` erstellt eine virtuelle Umgebung. Das Flag `-m` führt das venv-Modul aus, und `venv` am Ende ist der Name des zu erstellenden Verzeichnisses.
:::

2. Virtuelle Umgebung aktivieren

Unter Linux/macOS:

```bash
source venv/bin/activate
```

Unter Windows:

```bash
venv\Scripts\activate
```

Sobald sie aktiviert ist, sehen Sie `(venv)` am Anfang Ihrer Eingabeaufforderung, was anzeigt, dass die virtuelle Umgebung aktiv ist.

:::quiz cheatsheet-virtual-environments-2
Wie aktivieren Sie eine virtuelle Umgebung unter Linux/macOS?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

Unter Linux/macOS aktivieren Sie eine virtuelle Umgebung mit `source venv/bin/activate`. Unter Windows würden Sie `venv\Scripts\activate` verwenden.
:::

3. Pakete installieren

Installieren Sie mit aktivierter virtueller Umgebung Pakete mit pip:

```bash
pip install package_name
```

Installierte Pakete sind spezifisch für diese virtuelle Umgebung.

4. Virtuelle Umgebung deaktivieren

Um die virtuelle Umgebung zu verlassen:

```bash
deactivate
```

Das Präfix `(venv)` verschwindet aus Ihrer Eingabeaufforderung.

:::quiz cheatsheet-virtual-environments-3
Was ist der Hauptzweck der Verwendung einer virtuellen Umgebung?

- [x] Zur Isolierung von Projektabhängigkeiten und Vermeidung der Füllung der Basis-Python-Installation
- [ ] Um Python schneller laufen zu lassen
- [ ] Zum Verschlüsseln von Python-Code
- [ ] Zum Kompilieren von Python in Maschinencode

Virtuelle Umgebungen ermöglichen es Ihnen, Python-Code in gekapselten Umgebungen zu testen und zu vermeiden, dass die Basis-Python-Installation mit Bibliotheken gefüllt wird, die möglicherweise nur für ein Projekt verwendet werden. Dies hilft bei der Verwaltung von Abhängigkeiten pro Projekt.
:::

## virtualenv

1. virtualenv installieren

```bash
pip install virtualenv
```

1. virtualenvwrapper-win (Windows) installieren

```bash
pip install virtualenvwrapper-win
```

Verwendung:

1. Eine virtuelle Umgebung namens `HelloWorld` erstellen

```bash
mkvirtualenv HelloWorld
```

Alles, was wir jetzt installieren, ist spezifisch für dieses Projekt. Und verfügbar für die Projekte, die wir mit dieser Umgebung verbinden.

1. Projektverzeichnis festlegen

Um unsere virtuelle Umgebung an unser aktuelles Arbeitsverzeichnis zu binden, geben wir einfach Folgendes ein:

```bash
setprojectdir .
```

1. Deaktivieren

Um in der Befehlszeile zu etwas anderem überzugehen, geben Sie `deactivate` ein, um Ihre Umgebung zu deaktivieren.

```bash
deactivate
```

Beachten Sie, wie die Klammern verschwinden.

1. Workon

Öffnen Sie die Eingabeaufforderung und geben Sie `workon HelloWorld` ein, um die Umgebung zu aktivieren und in Ihren Stammprojektordner zu wechseln

```bash
workon HelloWorld
```

## Poetry

Erstelle ein Projekt mit [Poetry](https://python-poetry.org/docs/). Lege Testwerkzeuge in der Entwicklungsgruppe ab. Versioniere `pyproject.toml` und `poetry.lock`, damit das Team `poetry install` ausführen kann.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

Ermittle im Projektordner den Pfad zum Interpreter. Wähle diesen Pfad in VS Code über `Python: Select Interpreter` aus. Der letzte Befehl führt vorhandene Tests aus.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **Von der [Pipenv Website](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv ist ein Werkzeug, das das Beste aus allen Paketierungswelten (bundler, composer, npm, cargo, yarn, etc.) in die Python-Welt bringen soll. Windows ist in unserer Welt ein erstklassiger Bürger.

1. Pipenv installieren

```bash
pip install pipenv
```

2. In Ihr Projektverzeichnis wechseln und die Pakete für Ihr Projekt installieren

```bash
cd my_project
pipenv install <package>
```

Pipenv installiert Ihr Paket und erstellt eine `Pipfile` für Sie im Verzeichnis Ihres Projekts. Die `Pipfile` wird verwendet, um zu verfolgen, welche Abhängigkeiten Ihr Projekt benötigt, falls Sie sie neu installieren müssen.

3. Pakete deinstallieren

```bash
pipenv uninstall <package>
```

4. Die virtuelle Umgebung aktivieren, die mit Ihrem Python-Projekt verknüpft ist

```bash
pipenv shell
```

5. Die virtuelle Umgebung verlassen

```bash
exit
```

Weitere Informationen und ein Video finden Sie unter [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) ist ein weiteres beliebtes Werkzeug zur Verwaltung von Python-Paketen.**
>
> Wo Pakete, Notebooks, Projekte und Umgebungen geteilt werden. Ihr Ort für kostenloses öffentliches Conda-Paket-Hosting.

Verwendung:

1. Virtuelle Umgebung erstellen

```bash
conda create -n HelloWorld
```

2. Um die virtuelle Umgebung zu verwenden, aktivieren Sie sie durch:

```bash
conda activate HelloWorld
```

Alles, was jetzt installiert wird, ist spezifisch für das Projekt HelloWorld

3. Virtuelle Umgebung verlassen

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) erstellt die Umgebung bei Bedarf. Füge mit `uv add` Abhängigkeiten hinzu und führe mit `uv run` Befehle in dieser Umgebung aus.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Versioniere `pyproject.toml` und `uv.lock`. Nach dem Klonen stellt `uv sync --locked` die Umgebung wieder her und bricht ab, falls die Lockdatei veraltet ist.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

Bei einem einzelnen Skript kannst du die Python-Version und Abhängigkeiten direkt in der Datei angeben. Führe diese Befehle in einem leeren Ordner aus.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Relevante Links

- [Packaging](/cheatsheet/packaging)
- [import()](/builtin/import)

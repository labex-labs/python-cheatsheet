---
title: 'Environnements Virtuels Python - Aide-mémoire Python'
description: "L'environnement virtuel permet de tester du code Python dans des espaces isolés et d'éviter de surcharger l'installation Python de base avec des bibliothèques spécifiques à un seul projet."
labUrl: 'https://labex.io/fr/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# Environnement Virtuel

L'utilisation d'un Environnement Virtuel sert à tester du code Python dans des environnements encapsulés, et également à éviter de remplir l'installation Python de base avec des bibliothèques que nous pourrions n'utiliser que pour un seul projet.

## venv

`venv` est le module de la bibliothèque standard pour créer des environnements virtuels dans Python 3.3+. Il est intégré à Python, donc aucune installation n'est requise.

1. Créer un environnement virtuel

```bash
python -m venv venv
```

Ou sur certains systèmes :

```bash
python3 -m venv venv
```

Ceci crée un répertoire `venv` dans votre dossier actuel contenant l'environnement virtuel.

:::quiz cheatsheet-virtual-environments-1
Quelle commande est utilisée pour créer un environnement virtuel avec `venv` ?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

La commande `python -m venv venv` crée un environnement virtuel. L'indicateur `-m` exécute le module venv, et `venv` à la fin est le nom du répertoire à créer.
:::

2. Activer l'environnement virtuel

Sur Linux/macOS :

```bash
source venv/bin/activate
```

Sur Windows :

```bash
venv\Scripts\activate
```

Une fois activé, vous verrez `(venv)` au début de votre invite de commande, indiquant que l'environnement virtuel est actif.

:::quiz cheatsheet-virtual-environments-2
Comment activer un environnement virtuel sur Linux/macOS ?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

Sur Linux/macOS, vous activez un environnement virtuel en utilisant `source venv/bin/activate`. Sur Windows, vous utiliseriez `venv\Scripts\activate`.
:::

3. Installer des paquets

Avec l'environnement virtuel activé, installez des paquets en utilisant pip :

```bash
pip install package_name
```

Les paquets installés seront spécifiques à cet environnement virtuel.

4. Désactiver l'environnement virtuel

Pour quitter l'environnement virtuel :

```bash
deactivate
```

Le préfixe `(venv)` disparaîtra de votre invite de commande.

:::quiz cheatsheet-virtual-environments-3
Quel est l'objectif principal de l'utilisation d'un environnement virtuel ?

- [x] Isoler les dépendances du projet et éviter de remplir l'installation Python de base
- [ ] Rendre Python plus rapide
- [ ] Crypter le code Python
- [ ] Compiler Python en code machine

Les environnements virtuels vous permettent de tester du code Python dans des environnements encapsulés et d'éviter de remplir l'installation Python de base avec des bibliothèques qui pourraient n'être utilisées que pour un seul projet. Cela aide à gérer les dépendances par projet.
:::

## virtualenv

1. Installer virtualenv

```bash
pip install virtualenv
```

1. Installer virtualenvwrapper-win (Windows)

```bash
pip install virtualenvwrapper-win
```

Utilisation :

1. Créer un environnement virtuel nommé `HelloWorld`

```bash
mkvirtualenv HelloWorld
```

Tout ce que nous installons maintenant sera spécifique à ce projet. Et disponible pour les projets que nous connectons à cet environnement.

1. Définir le répertoire du projet

Pour lier notre virtualenv à notre répertoire de travail actuel, nous entrons simplement :

```bash
setprojectdir .
```

1. Désactiver

Pour passer à autre chose dans l'invite de commande, tapez `deactivate` pour désactiver votre environnement.

```bash
deactivate
```

Remarquez comment les parenthèses disparaissent.

1. Travailler sur (Workon)

Ouvrez l'invite de commande et tapez `workon HelloWorld` pour activer l'environnement et vous déplacer vers le dossier racine de votre projet

```bash
workon HelloWorld
```

## Poetry

Créez un projet avec [Poetry](https://python-poetry.org/docs/). Placez les outils de test dans le groupe de développement. Versionnez `pyproject.toml` et `poetry.lock` pour que l’équipe puisse exécuter `poetry install`.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

Obtenez le chemin de l’interpréteur depuis le dossier du projet. Dans VS Code, lancez `Python: Select Interpreter` et choisissez ce chemin. Exécutez la dernière commande après avoir écrit les tests.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **Du site web de [Pipenv](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv est un outil qui vise à apporter le meilleur de tous les mondes du packaging (bundler, composer, npm, cargo, yarn, etc.) au monde Python. Windows est un citoyen de première classe, dans notre monde.

1. Installer pipenv

```bash
pip install pipenv
```

2. Entrez dans le répertoire de votre projet et installez les paquets pour votre projet

```bash
cd my_project
pipenv install <package>
```

Pipenv installera votre paquet et créera un Pipfile pour vous dans le répertoire de votre projet. Le Pipfile est utilisé pour suivre les dépendances dont votre projet a besoin au cas où vous devriez les réinstaller.

3. Désinstaller des paquets

```bash
pipenv uninstall <package>
```

4. Activer l'environnement virtuel associé à votre projet Python

```bash
pipenv shell
```

5. Quitter l'environnement virtuel

```bash
exit
```

Trouvez plus d'informations et une vidéo sur [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) est un autre outil populaire pour gérer les paquets Python.**
>
> Où les paquets, les notebooks, les projets et les environnements sont partagés. Votre lieu pour l'hébergement public gratuit de paquets conda.

Utilisation :

1. Créer un environnement virtuel

```bash
conda create -n HelloWorld
```

2. Pour utiliser l'environnement virtuel, activez-le par :

```bash
conda activate HelloWorld
```

Tout ce qui est installé maintenant sera spécifique au projet HelloWorld

3. Quitter l'environnement virtuel

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) crée l’environnement à la demande. Utilisez `uv add` pour ajouter des dépendances et `uv run` pour exécuter une commande dans cet environnement.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Versionnez `pyproject.toml` et `uv.lock`. Après le clonage, `uv sync --locked` restaure l’environnement et échoue si le fichier de verrouillage doit être mis à jour.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

Pour un script autonome, indiquez la version de Python et les dépendances dans le fichier lui-même. Exécutez ces commandes dans un dossier vide.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Liens pertinents

- [Packaging](/cheatsheet/packaging)
- [import()](/builtin/import)

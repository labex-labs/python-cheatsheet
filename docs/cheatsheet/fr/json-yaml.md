---
title: 'Python JSON et YAML - Aide-mémoire Python'
description: "JSON (JavaScript Object Notation) est un format léger pour stocker et transporter des données. JSON est souvent utilisé lorsque les données sont envoyées d'un serveur à une page web."
labUrl: 'https://labex.io/fr/labs/python-python-json-and-yaml-633659?course=python-cheatsheet'
---

# JSON et YAML

## JSON

JSON signifie JavaScript Object Notation et est un format léger pour stocker et transporter des données. JSON est souvent utilisé lorsque des données sont envoyées d'un serveur à une page web.

```python
# Read JSON file: json.load() parses JSON from file object
import json
with open("filename.json", "r") as f:  # Open file in read mode
    content = json.load(f)  # Parse JSON and return Python dict/list
```

Écrire un fichier JSON avec :

```python
# Write JSON file: json.dump() writes Python object as JSON
import json

content = {"name": "Joe", "age": 20}
with open("filename.json", "w") as f:  # Open file in write mode
    json.dump(content, f, indent=2)  # Write JSON with 2-space indentation
```

:::quiz cheatsheet-json-yaml-1
Quelle fonction est utilisée pour écrire un dictionnaire Python dans un fichier JSON ?

- [ ] `json.write()`
- [x] `json.dump()`
- [ ] `json.save()`
- [ ] `json.export()`

La fonction `json.dump()` écrit un objet Python (comme un dictionnaire) dans un fichier JSON. `json.load()` est utilisée pour lire les fichiers JSON.
:::

## YAML

Comparé au JSON, YAML permet une maintenabilité humaine bien meilleure et donne la possibilité d'ajouter des commentaires. C'est un choix pratique pour les fichiers de configuration qu'un humain devra éditer.

Il existe deux bibliothèques principales permettant d'accéder aux fichiers YAML :

- [PyYaml](https://pypi.python.org/pypi/PyYAML)
- [Ruamel.yaml](https://pypi.python.org/pypi/ruamel.yaml)

Installez-les en utilisant `pip install` dans votre environnement virtuel.

La première est plus facile à utiliser, mais la seconde, Ruamel, implémente beaucoup mieux la spécification YAML et permet par exemple de modifier un contenu YAML sans altérer les commentaires.

Ouvrir un fichier YAML avec :

```python
# Read YAML file using ruamel.yaml library
from ruamel.yaml import YAML

with open("filename.yaml") as f:
    yaml=YAML()  # Create YAML parser instance
    yaml.load(f)  # Parse YAML and return Python dict/list
```

:::quiz cheatsheet-json-yaml-2
Quel est un avantage de YAML par rapport à JSON ?

- [ ] Les fichiers YAML sont plus petits
- [ ] YAML est plus rapide à analyser
- [x] YAML permet les commentaires et est plus lisible par l'homme
- [ ] YAML est intégré à Python

YAML permet les commentaires et est plus lisible par l'homme que JSON, ce qui en fait un choix pratique pour les fichiers de configuration que les humains doivent éditer.
:::

## Anyconfig

[Anyconfig](https://pypi.python.org/pypi/anyconfig) est un paquet très pratique, permettant d'abstraire complètement le format de fichier de configuration sous-jacent. Il permet de charger un dictionnaire Python à partir de JSON, YAML, TOML, et autres.

Installez-le avec :

```bash
pip install anyconfig
```

Utilisation :

```python
# anyconfig: load configuration files in various formats (JSON, YAML, TOML, etc.)
import anyconfig
conf1 = anyconfig.load("/path/to/foo/conf.d/a.yml")  # Auto-detects format
```

:::quiz cheatsheet-json-yaml-3
Que permet la bibliothèque anyconfig ?

- [x] Charger des fichiers de configuration dans divers formats (JSON, YAML, TOML) sans spécifier le format
- [ ] Convertir entre différents formats de configuration
- [ ] Valider la syntaxe des fichiers de configuration
- [ ] Crypter les fichiers de configuration

La bibliothèque anyconfig abstrait le format de fichier de configuration sous-jacent, vous permettant de charger des dictionnaires Python à partir de JSON, YAML, TOML et d'autres formats sans avoir besoin de savoir quel format est utilisé.
:::

## Liens pertinents

- [Lecture et Écriture de Fichiers](/cheatsheet/reading-and-writing-files)
- [Dictionnaires Python](/cheatsheet/dictionaries)
- [Le Module json](/modules/json-module)
- [10 Opérations Essentielles sur le Système de Fichiers que Tout Développeur Devrait Connaître](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [dict()](/builtin/dict)

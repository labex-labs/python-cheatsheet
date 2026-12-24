---
title: 'Fonction intégrée Python open() - Aide-mémoire Python'
description: "Ouvre un fichier et retourne un objet fichier correspondant. Si le fichier ne peut être ouvert, une OSError est levée. Consultez Lecture et écriture de fichiers pour plus d'exemples d'utilisation de cette fonction."
---

# Fonction intégrée Python open()

> **Extrait de la [documentation Python 3](https://docs.python.org/3/library/functions.html#open)**
>
> Ouvre un fichier et retourne un objet fichier correspondant. Si le fichier ne peut pas être ouvert, une OSError est levée. Consultez [Lecture et écriture de fichiers](/cheatsheet/file-directory-path) pour plus d'exemples sur l'utilisation de cette fonction.

## Introduction

La fonction `open()` en Python est utilisée pour ouvrir un fichier et retourne un objet fichier. C'est la manière standard d'interagir avec les fichiers sur votre système. Vous pouvez spécifier le mode d'ouverture du fichier, tel que lecture, écriture ou ajout.

## Exemples

```python
# Ouvre un tout nouveau fichier (le mode 'x' lèvera une erreur s'il existe déjà)
spam = open('spam.txt', mode='x')
spam.write('Ma première ligne\n\n')
spam.close()
```

```python
# Ajoute au fichier et le ferme automatiquement après
with open('spam.txt', mode='a') as spam:
    spam.write('Ma deuxième ligne')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
Ma première ligne

Ma deuxième ligne
```

## Liens pertinents

- [Cheat Sheet : Lecture et écriture de fichiers](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet : Chemin de fichier et de répertoire](/cheatsheet/file-directory-path)
- [Cheat Sheet : Gestionnaires de contexte (instruction with)](/cheatsheet/context-manager)
- [Blog : Essentiels de Pathlib](/blog/python-pathlib-essentials)
- [Module : os](/modules/os-module)
- [Module : pathlib](/modules/pathlib-module)

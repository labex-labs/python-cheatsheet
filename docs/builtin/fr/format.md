---
title: 'Fonction intégrée format() de Python - Aide-mémoire Python'
description: "Convertit une valeur en une représentation « formatée », contrôlée par format_spec. L'interprétation de format_spec dépendra du type de l'argument value [...]."
---

# Fonction intégrée format() de Python

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#format)**
>
> Convertit une valeur en une représentation « formatée », contrôlée par format_spec. L'interprétation de format_spec dépendra du type de l'argument value. [...].

## Introduction

La fonction `format()` en Python est une fonction intégrée polyvalente qui vous permet de créer des chaînes formatées. Elle offre un moyen d'intégrer des valeurs dans une chaîne, de contrôler leur alignement et de spécifier leur présentation, comme le nombre de décimales ou le remplissage.

La fonction [format()](/builtin/format) formate une valeur spécifiée dans un format spécifié.

## Examples

```python
name = 'Micheal'
company = 'Dunder Mifflin'

print("My name is {0} and I work for {1}.".format(name, company))

# Formatting string (faster and easier)
print(f"My name is {name} and I work for {company}.")
```

```output
My name is Micheal and I work for Dunder Mifflin.
My name is Micheal and I work for Dunder Mifflin.
```

## Relevant links

- [str()](/builtin/str/)
- [Formatage de chaînes](/cheatsheet/string-formatting)
- [Manipulation de chaînes](/cheatsheet/manipulating-strings)
- [print()](/builtin/print)

---
title: 'Fonction intégrée Python __import__() - Fiche mémo Python'
description: "Cette fonction est appelée par l'instruction import. Elle peut être remplacée [...] pour modifier la sémantique de l'instruction import, mais cela est fortement déconseillé car il est généralement plus simple d'utiliser des crochets d'importation [...]. L'utilisation directe de __import__() est également découragée au profit de importlib.import_module()."
---

# Fonction intégrée Python `__import__`

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#import__)**
>
> Cette fonction est invoquée par l'instruction import. Elle peut être remplacée [...] afin de modifier la sémantique de l'instruction import, mais cela est fortement déconseillé car il est généralement plus simple d'utiliser des crochets d'importation [...]. L'utilisation directe de `__import__()` est également déconseillée au profit de `importlib.import_module()`.

## Introduction

La fonction `__import__()` est la fonction sous-jacente qui est appelée par l'instruction `import`. Bien qu'il soit possible de l'utiliser directement, c'est généralement déconseillé. Pour importer des modules dynamiquement, la fonction `importlib.import_module()` est l'approche recommandée.

### Exemple

Voici comment vous pourriez utiliser `__import__()` pour importer dynamiquement le module `math` :

```python
# Importer dynamiquement le module 'math'
math_module = __import__('math')

# Maintenant vous pouvez l'utiliser comme un import normal
print(math_module.sqrt(4))
```

```output
2.0
```

Cependant, la manière recommandée utilisant `importlib` est :

```python
import importlib

math_module = importlib.import_module('math')
print(math_module.sqrt(4))
```

```output
2.0
```

## Liens pertinents

- [Module importlib](https://docs.python.org/3/library/importlib.html)
- [Packaging](/cheatsheet/packaging)
- [Projets Python avec Poetry et VS Code (Partie 1)](/blog/python-projects-with-poetry-and-vscode-part-1)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

---
title: 'Fonction intégrée Python locals() - Aide-mémoire Python'
description: "Met à jour et renvoie un dictionnaire représentant la table des symboles locaux actuelle. Les variables libres sont renvoyées par locals() lorsqu'elle est appelée dans des blocs de fonction, mais pas dans des blocs de classe. Notez qu'au niveau du module, locals() et globals() sont le même dictionnaire."
---

# La fonction intégrée locals() de Python

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#locals)**
>
> Met à jour et retourne un dictionnaire représentant la table des symboles locale actuelle. Les variables libres sont retournées par locals() lorsqu'elle est appelée dans des blocs de fonction, mais pas dans des blocs de classe. Notez qu'au niveau du module, locals() et [globals()](/builtin/globals) sont le même dictionnaire.

## Introduction

La fonction `locals()` retourne un dictionnaire représentant la table des symboles locale actuelle. Cela inclut toutes les variables locales, les arguments et les autres objets dans la portée actuelle.

C'est un outil utile pour inspecter l'espace de noms local.

### Exemple

```python
def my_function(arg1, arg2):
    local_var = "I am local"
    print(locals())

my_function("hello", "world")
```

```output
{'arg1': 'hello', 'arg2': 'world', 'local_var': 'I am local'}
```

## Liens pertinents

- [Cheat Sheet : Débogage](/cheatsheet/debugging)
- [Cheat Sheet : Fonctions](/cheatsheet/functions)
- [Cheat Sheet : Dictionnaires](/cheatsheet/dictionaries)
- [globals()](/builtin/globals)
- [dir()](/builtin/dir)

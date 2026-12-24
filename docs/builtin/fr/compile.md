---
title: 'Fonction intégrée compile() de Python - Aide-mémoire Python'
description: "Compile la source en un objet code ou AST. Les objets code peuvent être exécutés par exec() ou eval(). La source peut être une chaîne normale, une chaîne d'octets ou un objet AST. Consultez la documentation du module ast pour savoir comment travailler avec les objets AST."
---

# Fonction intégrée Python compile()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#compile)**
>
> Compile la source en un objet code ou AST. Les objets code peuvent être exécutés par [exec()](/builtin/exec) ou [eval()](/builtin/eval). source peut être soit une chaîne normale, une chaîne d'octets, soit un objet AST. Consultez la documentation du module ast pour savoir comment travailler avec les objets AST.

## Introduction

La fonction `compile()` en Python est une fonction intégrée utilisée pour convertir une chaîne de caractères ou un objet Abstract Syntax Tree (AST) en un objet code. Cet objet code peut ensuite être exécuté par des fonctions telles que [exec()](/builtin/exec) ou [eval()](/builtin/eval).

## Exemple

Voici un exemple de base de son fonctionnement :

```python
code_string = """
def hello_world():
    print('Hello, world!')

hello_world()
"""

# Compile la chaîne en un objet code
# Le mode 'exec' est utilisé pour une séquence d'instructions.
# Le mode 'eval' est pour une seule expression.
# Le mode 'single' est pour une seule instruction interactive.
code_object = compile(code_string, '<string>', 'exec')

# Exécute l'objet code
exec(code_object)
```

```output
Hello, world!
```

## Liens pertinents

- [Cheat Sheet : Débogage](/cheatsheet/debugging)
- [exec()](/builtin/exec)
- [eval()](/builtin/eval)
- [breakpoint()](/builtin/breakpoint)

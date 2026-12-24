---
title: 'Gestion des Exceptions Python - Fiche Récapitulative Python'
description: "En Python, la gestion des exceptions est le processus de réponse à l'occurrence d'exceptions."
labUrl: 'https://labex.io/fr/labs/python-python-exception-handling-633656?course=python-cheatsheet'
---

# Gestion des Exceptions Python

> **[Gestion des exceptions](https://en.wikipedia.org/wiki/Exception_handling)**
>
> En informatique et en programmation informatique, la gestion des exceptions est le processus de réponse à l'occurrence d'exceptions – des conditions anormales ou exceptionnelles nécessitant un traitement spécial.

Python possède de nombreuses [exceptions intégrées](https://docs.python.org/3/library/exceptions.html) qui sont levées lorsqu'un programme rencontre une erreur, et la plupart des bibliothèques externes, comme la populaire [Requests](https://requests.readthedocs.io/en/latest), incluent ses propres [exceptions personnalisées](https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions) que nous devrons gérer.

## Gestion des exceptions de base

Vous ne pouvez pas diviser par zéro, c'est une vérité mathématique, et si vous essayez de le faire en Python, l'interpréteur lèvera l'exception intégrée [ZeroDivisionError](https://docs.python.org/3/library/exceptions.html#ZeroDivisionError) :

```python
def divide(dividend , divisor):
    print(dividend / divisor)

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ZeroDivisionError: division by zero
```

Supposons que nous ne voulions pas que notre programme arrête son exécution ou n'affiche à l'utilisateur un résultat qu'il ne comprendra pas. Disons que nous voulons imprimer un message utile et clair, alors nous devons **_gérer_** l'exception avec les mots-clés `try` et `except` :

```python
# try-except: gérer les exceptions avec élégance
def divide(dividend , divisor):
    try:  # Essayer d'exécuter ce code
        print(dividend / divisor)
    except ZeroDivisionError:  # Capturer le type d'exception spécifique
        print('Vous ne pouvez pas diviser par 0')

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Vous ne pouvez pas diviser par 0
```

:::quiz cheatsheet-exception-handling-1
Quels mots-clés sont utilisés pour gérer les exceptions en Python ?

- [x] `try` et `except`
- [ ] `catch` et `handle`
- [ ] `error` et `rescue`
- [ ] `if` et `else`

Python utilise `try` pour marquer le code qui pourrait lever une exception, et `except` pour gérer les exceptions spécifiques qui se produisent.
:::

## Gestion de multiples exceptions à l'aide d'un seul bloc d'exception

Vous pouvez également gérer plusieurs exceptions sur une seule ligne comme suit sans avoir besoin de créer plusieurs blocs d'exception.

```python
# Gérer plusieurs exceptions dans un seul bloc except
def divide(dividend , divisor):
    try:
        if (dividend == 10):
          var = 'str' + 1  # Ceci lèvera TypeError
        else:
          print(dividend / divisor)
    except (ZeroDivisionError, TypeError) as error:  # Capturer plusieurs types d'exceptions
        print(error)  # Afficher le message d'erreur

divide(dividend=20, divisor=5)
```

```output
4
```

```python
divide(dividend=10, divisor=5)
```

```output
can only concatenate str (not "int") to str
```

```python
divide(dividend=10, divisor=0)
```

```output
division by zero
```

:::quiz cheatsheet-exception-handling-2
Pouvez-vous gérer plusieurs types d'exceptions dans un seul bloc `except` ?

- [ ] Non, vous devez utiliser des blocs `except` séparés pour chaque type d'exception
- [x] Oui, en les plaçant dans un tuple comme `except (Exception1, Exception2)`
- [ ] Oui, mais seulement s'ils sont liés
- [ ] Non, Python ne prend pas cela en charge

Vous pouvez gérer plusieurs types d'exceptions dans un seul bloc `except` en les plaçant dans un tuple : `except (ZeroDivisionError, TypeError) as error:`
:::

## Code Finally dans la gestion des exceptions

Le code à l'intérieur de la section `finally` est toujours exécuté, qu'une exception ait été levée ou non :

```python
# Bloc finally : s'exécute toujours, quelles que soient les exceptions
def divide(dividend , divisor):
    try:
        print(dividend / divisor)
    except ZeroDivisionError:
        print('Vous ne pouvez pas diviser par 0')
    finally:  # S'exécute toujours, même si une exception se produit
        print('Exécution terminée')

divide(dividend=10, divisor=5)
```

```output
2.0
Exécution terminée
```

```python
divide(dividend=10, divisor=0)
```

```output
Vous ne pouvez pas diviser par 0
Exécution terminée
```

:::quiz cheatsheet-exception-handling-3
Quand le bloc `finally` s'exécute-t-il ?

- [ ] Seulement lorsqu'une exception se produit
- [ ] Seulement lorsqu'aucune exception ne se produit
- [x] Toujours, qu'une exception se soit produite ou non
- [ ] Jamais

Le bloc `finally` s'exécute toujours, qu'une exception se soit produite ou non. Il est utile pour le code de nettoyage qui doit s'exécuter quel que soit le résultat.
:::

## Exceptions personnalisées

Les exceptions personnalisées s'initialisent en créant une `class` qui hérite de la classe de base `Exception` de Python, et sont levées à l'aide du mot-clé `raise` :

```python
# Exception personnalisée : créée en héritant de la classe Exception
class MyCustomException(Exception):
    pass

raise MyCustomException  # Lever l'exception personnalisée
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException
```

Pour déclarer un message d'exception personnalisé, vous pouvez le passer comme paramètre :

```python
class MyCustomException(Exception):
    pass

raise MyCustomException('Un message personnalisé pour mon exception personnalisée')
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException: Un message personnalisé pour mon exception personnalisée
```

La gestion d'une exception personnalisée est la même que pour toute autre :

```python
try:
    raise MyCustomException('Un message personnalisé pour mon exception personnalisée')
except MyCustomException:
    print('Mon exception personnalisée a été levée')
```

```output
Mon exception personnalisée a été levée
```

:::quiz cheatsheet-exception-handling-4
Comment créez-vous une exception personnalisée en Python ?

- [x] Créez une classe qui hérite de la classe `Exception`
- [ ] Utilisez le décorateur `@exception`
- [ ] Appelez `Exception.create()`
- [ ] Importez-la à partir d'un module spécial

Les exceptions personnalisées sont créées en définissant une classe qui hérite de la classe de base `Exception`. Vous pouvez ensuite les lever et les gérer comme des exceptions intégrées.
:::

## Liens pertinents

- [Flux de contrôle](/cheatsheet/control-flow)
- [breakpoint()](/builtin/breakpoint)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)

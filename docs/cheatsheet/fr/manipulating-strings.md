---
title: 'Manipulation de Chaînes - Aide-Mémoire Python'
description: "Un caractère d'échappement est créé en tapant une barre oblique inverse \ suivie du caractère à insérer."
labUrl: 'https://labex.io/fr/labs/python-python-string-manipulation-633668?course=python-cheatsheet'
---

# Manipulation des Chaînes de Caractères

## Caractères d'échappement

Un caractère d'échappement est créé en tapant une barre oblique inverse `\` suivie du caractère que vous souhaitez insérer.

| Caractère d'échappement | Affiche comme                  |
| ----------------------- | ------------------------------ |
| `\'`                    | Guillemet simple               |
| `\"`                    | Guillemet double               |
| `\t`                    | Tabulation                     |
| `\n`                    | Nouvelle ligne (saut de ligne) |
| `\\`                    | Barre oblique inverse          |
| `\b`                    | Retour arrière                 |
| `\ooo`                  | Valeur octale                  |
| `\r`                    | Retour chariot                 |

```python
# Caractères d'échappement : utiliser la barre oblique inverse pour insérer des caractères spéciaux
# \n = nouvelle ligne, \' = guillemet simple
print("Hello there!\nHow are you?\nI\'m doing fine.")
```

```output
Hello there!
How are you?
I'm doing fine.
```

## Chaînes brutes (Raw strings)

Une chaîne brute ignore entièrement tous les caractères d'échappement et affiche toute barre oblique inverse qui apparaît dans la chaîne.

```python
# Chaîne brute (préfixe r) : traite les barres obliques inverses comme des caractères littéraux
print(r"Hello there!\nHow are you?\nI\'m doing fine.")  # \n affiché littéralement
```

```output
Hello there!\nHow are you?\nI\'m doing fine.
```

Les chaînes brutes sont principalement utilisées pour la définition des [expressions régulières](/cheatsheet/regular-expressions).

:::quiz cheatsheet-manipulating-strings-1
Que fait une chaîne brute (précédée de `r`) en Python ?

- [ ] Convertit tous les caractères en majuscules
- [x] Traite les barres obliques inverses comme des caractères littéraux, ignorant les séquences d'échappement
- [ ] Supprime tous les espaces
- [ ] Inverse la chaîne

Les chaînes brutes (précédées de `r`) traitent les barres obliques inverses comme des caractères littéraux, de sorte que les séquences d'échappement telles que `\n` ne sont pas interprétées.
:::

## Chaînes multilignes

```python
print(
"""Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob"""
)
```

```output
Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob
```

## Indexation et découpage (Slicing) des chaînes

    H   e   l   l   o       w   o   r   l   d    !
    0   1   2   3   4   5   6   7   8   9   10   11

### Indexation

```python
# Indexation de chaîne : accéder aux caractères par position (base 0)
spam = 'Hello world!'

spam[0]  # Retourne le premier caractère : 'H'
```

```output
'H'
```

```python
spam[4]
```

```output
'o'
```

```python
spam[-1]
```

```output
'!'
```

### Découpage (Slicing)

```python
# Découpage de chaîne : extraire une sous-chaîne en utilisant la syntaxe [début:fin]
spam = 'Hello world!'

spam[0:5]  # Retourne les caractères de l'index 0 à 4 : 'Hello'
```

```output
'Hello'
```

```python
spam[:5]
```

```output
'Hello'
```

```python
spam[6:]
```

```output
'world!'
```

```python
spam[6:-1]
```

```output
'world'
```

```python
spam[:-1]
```

```output
'Hello world'
```

```python
spam[::-1]
```

```output
'!dlrow olleH'
```

:::quiz cheatsheet-manipulating-strings-2
Que fait `spam[::-1]` sur une chaîne ?

- [ ] Retourne le premier caractère
- [ ] Retourne le dernier caractère
- [x] Inverse la chaîne
- [ ] Supprime tous les caractères

La tranche `[::-1]` inverse une chaîne en parcourant tous les caractères à rebours. La valeur de pas `-1` signifie "revenir en arrière".
:::

```python
fizz = spam[0:5]
fizz
```

```output
'Hello'
```

## Les opérateurs in et not in

```python
'Hello' in 'Hello World'
```

```output
True
```

```python
'Hello' in 'Hello'
```

```output
True
```

```python
'HELLO' in 'Hello World'
```

```output
False
```

```python
'' in 'spam'
```

```output
True
```

```python
'cats' not in 'cats and dogs'
```

```output
False
```

## upper(), lower() et title()

Transforme une chaîne en majuscules, minuscules et en casse de titre :

```python
greet = 'Hello world!'
greet.upper()
```

```output
'HELLO WORLD!'
```

```python
greet.lower()
```

```output
'hello world!'
```

```python
greet.title()
```

```output
'Hello World!'
```

## Méthodes isupper() et islower()

Retourne `True` ou `False` après avoir évalué si une chaîne est en majuscules ou en minuscules :

```python
spam = 'Hello world!'
spam.islower()
```

```output
False
```

```python
spam.isupper()
```

```output
False
```

```python
'HELLO'.isupper()
```

```output
True
```

```python
'abc12345'.islower()
```

```output
True
```

```python
'12345'.islower()
```

```output
False
```

```python
'12345'.isupper()
```

```output
False
```

## Les méthodes isX des chaînes

| Méthode     | Description                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ |
| isalpha()   | retourne `True` si la chaîne ne contient que des lettres.                                                                      |
| isalnum()   | retourne `True` si la chaîne ne contient que des lettres et des chiffres.                                                      |
| isdecimal() | retourne `True` si la chaîne ne contient que des nombres.                                                                      |
| isspace()   | retourne `True` si la chaîne ne contient que des espaces, des tabulations et des sauts de ligne.                               |
| istitle()   | retourne `True` si la chaîne ne contient que des mots commençant par une majuscule suivie uniquement de caractères minuscules. |

## startswith() et endswith()

```python
'Hello world!'.startswith('Hello')
```

```output
True
```

```python
'Hello world!'.endswith('world!')
```

```output
True
```

```python
'abc123'.startswith('abcdef')
```

```output
False
```

```python
'abc123'.endswith('12')
```

```output
False
```

```python
'Hello world!'.startswith('Hello world!')
```

```output
True
```

```python
'Hello world!'.endswith('Hello world!')
```

```output
True
```

:::quiz cheatsheet-manipulating-strings-3
Que retourne `startswith()` ?

- [x] `True` si la chaîne commence par la sous-chaîne spécifiée, `False` sinon
- [ ] La sous-chaîne qui correspond au début
- [ ] L'index où la sous-chaîne commence
- [ ] Une nouvelle chaîne sans le préfixe

La méthode `startswith()` retourne une valeur booléenne : `True` si la chaîne commence par la sous-chaîne spécifiée, `False` sinon.
:::

## join() et split()

### join()

La méthode `join()` prend tous les éléments d'un itérable, comme une [liste](/cheatsheet/lists-and-tuples), un [dictionnaire](/cheatsheet/dictionaries), un [tuple](/cheatsheet/lists-and-tuples#le-type-de-donnees-tuple) ou un [ensemble](/cheatsheet/sets), et les joint en une seule chaîne. Vous pouvez également spécifier un séparateur.

```python
''.join(['My', 'name', 'is', 'Simon'])
```

```output
'MynameisSimon'
```

```python
', '.join(['cats', 'rats', 'bats'])
```

```output
'cats, rats, bats'
```

```python
' '.join(['My', 'name', 'is', 'Simon'])
```

```output
'My name is Simon'
```

```python
'ABC'.join(['My', 'name', 'is', 'Simon'])
```

```output
'MyABCnameABCisABCSimon'
```

### split()

La méthode `split()` divise une `chaîne` en une `liste`. Par défaut, elle utilise les espaces pour séparer les éléments, mais vous pouvez également définir un autre caractère de votre choix :

```python
'My name is Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'MyABCnameABCisABCSimon'.split('ABC')
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'My name is Simon'.split('m')
```

```output
['My na', 'e is Si', 'on']
```

```python
' My  name is  Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
' My  name is  Simon'.split(' ')
```

```output
['', 'My', '', 'name', 'is', '', 'Simon']
```

:::quiz cheatsheet-manipulating-strings-4
Que retourne `split()` lorsqu'il est appelé sur une chaîne ?

- [ ] Une chaîne
- [x] Une liste de chaînes
- [ ] Un tuple de chaînes
- [ ] Un dictionnaire

La méthode `split()` divise une chaîne en une liste de sous-chaînes. Par défaut, elle divise sur les espaces, mais vous pouvez spécifier un séparateur différent.
:::

## Justification du texte avec rjust(), ljust() et center()

```python
'Hello'.rjust(10)
```

```output
'     Hello'
```

```python
'Hello'.rjust(20)
```

```output
'               Hello'
```

```python
'Hello World'.rjust(20)
```

```output
'         Hello World'
```

```python
'Hello'.ljust(10)
```

```output
'Hello     '
```

```python
'Hello'.center(20)
```

```output
'       Hello       '
```

Un deuxième argument optionnel pour `rjust()` et `ljust()` spécifiera un caractère de remplissage autre que l'espace :

```python
'Hello'.rjust(20, '*')
```

```output
'***************Hello'
```

```python
'Hello'.ljust(20, '-')
```

```output
'Hello---------------'
```

```python
'Hello'.center(20, '=')
```

```output
'=======Hello========'
```

## Suppression des espaces avec strip(), rstrip(), et lstrip()

```python
spam = '    Hello World     '
spam.strip()
```

```output
'Hello World'
```

```python
spam.lstrip()
```

```output
'Hello World     '
```

```python
spam.rstrip()
```

```output
'    Hello World'
```

```python
spam = 'SpamSpamBaconSpamEggsSpamSpam'
spam.strip('ampS')
```

```output
'BaconSpamEggs'
```

## La méthode Count

Compte le nombre d'occurrences d'un caractère ou d'une sous-chaîne donnée dans la chaîne sur laquelle elle est appliquée. Peut recevoir optionnellement un index de début et de fin.

```python
sentence = 'one sheep two sheep three sheep four'
sentence.count('sheep')
```

```output
3
```

```python
sentence.count('e')
```

```output
9
```

```python
# retourne le compte de 'e' après 'one sh' i.e 6 caractères depuis le début de la chaîne
sentence.count('e', 6)
```

```output
8
```

```python
sentence.count('e', 7)
```

```output
7
```

## Méthode Replace

Remplace toutes les occurrences d'une sous-chaîne donnée par une autre sous-chaîne. Peut recevoir optionnellement un troisième argument pour limiter le nombre de remplacements. Retourne une nouvelle chaîne.

```python
text = "Hello, world!"
text.replace("world", "planet")
```

```output
'Hello, planet!'
```

```python
fruits = "apple, banana, cherry, apple"
fruits.replace("apple", "orange", 1)
```

```output
'orange, banana, cherry, apple'
```

```python
sentence = "I like apples, Apples are my favorite fruit"
sentence.replace("apples", "oranges")
```

```output
'I like oranges, Apples are my favorite fruit'
```

:::quiz cheatsheet-manipulating-strings-5
Que retourne la méthode `replace()` ?

- [ ] Modifie la chaîne d'origine
- [ ] Retourne `None`
- [x] Retourne une nouvelle chaîne avec les remplacements effectués
- [ ] Retourne une liste des chaînes remplacées

La méthode `replace()` retourne une nouvelle chaîne avec toutes les occurrences de l'ancienne sous-chaîne remplacées par la nouvelle sous-chaîne. La chaîne d'origine n'est pas modifiée.
:::

## Liens pertinents

- [format()](/builtin/format)
- [len()](/builtin/len)
- [str()](/builtin/str)
- [repr()](/builtin/repr)
- [input()](/builtin/input)
- [Formatage de Chaînes](/cheatsheet/string-formatting)
- [Expressions Régulières](/cheatsheet/regular-expressions)

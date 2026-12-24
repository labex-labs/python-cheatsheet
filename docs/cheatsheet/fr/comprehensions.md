---
title: 'Compréhensions Python - Aide-mémoire Python'
description: 'Les compréhensions de liste offrent une manière concise de créer des listes'
labUrl: 'https://labex.io/fr/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Compréhensions Python

Les compréhensions de liste (List Comprehensions) sont un type de syntaxe spécial qui nous permet de créer des listes à partir d'autres listes, et sont incroyablement utiles lorsque l'on travaille avec des nombres et avec un ou deux niveaux de boucles `for` imbriquées.

> **Tiré du tutoriel Python 3 [tutoriel](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> Les compréhensions de liste offrent un moyen concis de créer des listes. [...] ou pour créer une sous-séquence de ces éléments qui satisfont une certaine condition.

## Passer d’une boucle à une liste en compréhension

Lisez les clauses `for` dans l’ordre des boucles. Filtrez chaque ligne avant la conversion. Le `if` final écarte des éléments et le `if ... else` initial choisit une valeur.

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

Pour calculer une somme, passez un générateur à `sum` afin d’éviter la liste intermédiaire.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## Compréhension de liste (List comprehension)

Voici comment nous créons une nouvelle liste à partir d'une collection existante avec une boucle `For`:

```python
# Traditional approach: create list using a for loop
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

Et voici comment nous faisons la même chose avec une compréhension de liste :

```python
# List comprehension: concise way to create a new list
# Syntax: [expression for item in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # Create list with all names
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
What is the basic syntax of a list comprehension?

- [x] `[expression for item in iterable]`
- [ ] `(expression for item in iterable)`
- [ ] `{expression for item in iterable}`
- [ ] `expression for item in iterable`

List comprehensions use square brackets `[]` with the syntax `[expression for item in iterable]`. This creates a new list by applying the expression to each item.
:::

Nous pouvons faire de même avec des nombres :

```python
# Nested list comprehension: create tuples from two ranges
# Equivalent to nested for loops
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## Ajout de conditions (Adding conditionals)

Si nous voulons que `new_list` ne contienne que les noms commençant par C, avec une boucle `for`, nous le ferions comme ceci :

```python
# Traditional approach: filter with if condition
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # Filter names starting with 'C'
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

Dans une compréhension de liste, nous ajoutons l'instruction `if` à la fin :

```python
# List comprehension with condition: filter items
# Syntax: [expression for item in iterable if condition]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
Where does the `if` condition go in a list comprehension?

- [ ] Before the `for` keyword
- [x] After the `for` clause
- [ ] Inside the expression
- [ ] Before the square brackets

In a list comprehension, the `if` condition comes after the `for` clause: `[expression for item in iterable if condition]`. This filters items based on the condition.
:::

Pour utiliser une instruction `if-else` dans une compréhension de liste :

```python
# List comprehension with if-else: conditional expression
# Syntax: [expression_if_true if condition else expression_if_false for item in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # Double even numbers
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **Compréhensions d'ensemble et de dictionnaire (Set and Dict comprehensions)**
>
> Les bases des compréhensions de `list` s'appliquent également aux **ensembles** (sets) et aux **dictionnaires** (dictionaries).

## Compréhension d'ensemble (Set comprehension)

```python
# Set comprehension: create a set using comprehension syntax
# Syntax: {expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # Convert all strings to uppercase
```

```output
{"ABC", "DEF"}
```

## Compréhension de dictionnaire (Dict comprehension)

```python
# Dict comprehension: swap keys and values
# Syntax: {key_expression: value_expression for item in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # Reverse key-value pairs
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
What syntax is used for dictionary comprehensions?

- [ ] `[key: value for item in iterable]`
- [ ] `(key: value for item in iterable)`
- [x] `{key_expression: value_expression for item in iterable}`
- [ ] `{key, value for item in iterable}`

Dictionary comprehensions use curly braces `{}` with the syntax `{key_expression: value_expression for item in iterable}`, similar to list comprehensions but with key-value pairs.
:::

Une compréhension de liste peut être générée à partir d'un dictionnaire :

```python
# List comprehension from dictionary: create formatted strings
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # Format as "KEY:value"
```

```output
['NAME:Pooka', 'AGE:5']
```

## Liens pertinents (Relevant links)

- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Python Sets](/cheatsheet/sets)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Types de Données](/cheatsheet/basics#types-de-donnees)

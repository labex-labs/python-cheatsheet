---
title: 'Compreensões Python - Guia Rápido Python'
description: 'Compreensões de lista oferecem uma maneira concisa de criar listas'
labUrl: 'https://labex.io/pt/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Compreensões Python

As List Comprehensions (Compreensões de Lista) são um tipo especial de sintaxe que nos permite criar listas a partir de outras listas, e são incrivelmente úteis ao lidar com números e com um ou dois níveis de loops `for` aninhados.

> **Do tutorial do Python 3 [aqui](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> List comprehensions provide a concise way to create lists. [...] or to create a subsequence of those elements that satisfy a certain condition.

## Do laço à compreensão de lista

Leia as cláusulas `for` na ordem dos laços. Filtre cada linha antes da conversão. O `if` no fim descarta elementos e o `if ... else` no início escolhe um valor.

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

Para calcular a soma, passe um gerador a `sum` e evite criar uma lista intermediária.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## List comprehension

É assim que criamos uma nova lista a partir de uma coleção existente com um Loop For:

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

E é assim que fazemos o mesmo com uma List Comprehension:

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

Podemos fazer o mesmo com números:

```python
# Nested list comprehension: create tuples from two ranges
# Equivalent to nested for loops
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## Adding conditionals

Se quisermos que `new_list` contenha apenas os nomes que começam com C, com um loop for, faríamos assim:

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

Em uma List Comprehension, adicionamos a instrução `if` no final:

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

Para usar uma instrução `if-else` em uma List Comprehension:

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

> **Set and Dict comprehensions**
>
> The basics of `list` comprehensions also apply to **sets** and **dictionaries**.

## Set comprehension

```python
# Set comprehension: create a set using comprehension syntax
# Syntax: {expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # Convert all strings to uppercase
```

```output
{"ABC", "DEF"}
```

## Dict comprehension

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

Uma List comprehension pode ser gerada a partir de um dicionário:

```python
# List comprehension from dictionary: create formatted strings
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # Format as "KEY:value"
```

```output
['NAME:Pooka', 'AGE:5']
```

## Relevant links

- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Python Sets](/cheatsheet/sets)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Tipos de Dados](/cheatsheet/basics#tipos-de-dados)

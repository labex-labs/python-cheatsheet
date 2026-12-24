---
title: Python Comprehensions - Python Cheat Sheet
description: "Build lists, sets and dictionaries with Python comprehensions. Compare a for loop with a one-line expression and filter items with an if clause."
labUrl: https://labex.io/labs/python-python-comprehensions-633649?course=python-cheatsheet
---

# Python Comprehensions

List Comprehensions are a special kind of syntax that let us create lists out of other lists, and are incredibly useful when dealing with numbers and with one or two levels of nested for loops.

> **From the Python 3 [tutorial](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> List comprehensions provide a concise way to create lists. [...] or to create a subsequence of those elements that satisfy a certain condition.

## From a loop to a list comprehension

Read the `for` clauses in loop order. Filter each row before converting it. An `if` after the loop skips items, while `if ... else` before it chooses a value.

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

For a sum, pass a generator to `sum` to avoid building the intermediate list.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## List comprehension

This is how we create a new list from an existing collection with a For Loop:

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

And this is how we do the same with a List Comprehension:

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

We can do the same with numbers:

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

If we want `new_list` to have only the names that start with C, with a for loop, we would do it like this:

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

In a List Comprehension, we add the `if` statement at the end:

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

To use an `if-else` statement in a List Comprehension:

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

A List comprehension can be generated from a dictionary:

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
- [Data Types](/cheatsheet/basics#data-types)

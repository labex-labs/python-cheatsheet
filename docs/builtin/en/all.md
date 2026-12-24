---
title: Python all() built-in function - Python Cheat Sheet
description: Return True if all elements of the iterable are true (or if the iterable is empty).
---

# Python all() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#all)**
>
> Return True if all elements of the iterable are true (or if the iterable is empty).

## Introduction

The `all()` function in Python is a built-in function that checks if all elements in an iterable are `True`. It returns `True` if every element evaluates to true, or if the iterable is empty. This is useful for validating conditions across a collection of items, such as checking if all numbers in a list are positive or if all required fields in a form are filled.

## Examples

```python
# All values are truthy
all([1, 2, 3])

# Contains a falsy value (0)
all([1, 0, 3])

# Contains a falsy value (empty string)
all(['a', '', 'c'])

# An empty iterable is considered True
all([])
```

```output
True
False
False
True
```

## Relevant links

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Data Types](/blog/python-data-types)
- [any()](/builtin/any)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

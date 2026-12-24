---
title: Python any() built-in function - Python Cheat Sheet
description: Return True if any element of the iterable is true. If the iterable is empty, return False.
---

# Python any() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#any)**
>
> Return True if any element of the iterable is true. If the iterable is empty, return False.

## Introduction

The `any()` function in Python is a built-in function that checks if at least one element in an iterable is `True`. It returns `True` if any element evaluates to true, and `False` if the iterable is empty or all elements are false. This is useful for quickly determining if a condition is met by any item in a collection.

## Examples

```python
# All values are falsy
any([0, '', False])

# Contains one truthy value (2)
any([0, 2, False])

# An empty iterable is considered False
any([])
```

```output
False
True
False
```

## Relevant links

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Data Types](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

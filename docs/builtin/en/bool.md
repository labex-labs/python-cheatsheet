---
title: Python bool() built-in function - Python Cheat Sheet
description: Return a Boolean value, i.e. one of True or False. x is converted using the standard truth testing procedure. If x is false or omitted, this returns False; otherwise, it returns True. The bool class is a subclass of int. It cannot be subclassed further. Its only instances are False and True.
---

# Python bool() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#bool)**
>
> Return a Boolean value, True or False. x is converted using the standard truth testing procedure. If x is false or omitted, this returns False; otherwise, it returns True. The bool class is a subclass of int. It cannot be subclassed further. Its only instances are False and True.

## Introduction

The `bool()` function in Python is a built-in function that converts a value to a Boolean (`True` or `False`). It follows the standard truth testing procedure, where values like `0`, `None`, and empty collections are considered `False`, while most other values are `True`. This is fundamental for controlling the flow of your program with conditional statements.

## Examples

### Falsy Values

These values are considered `False`:

```python
bool(False)
bool(None)
bool(0)
bool(0.0)
bool('')      # empty string
bool([])      # empty list
bool({})      # empty dict
bool(set())   # empty set
```

```output
False
False
False
False
False
False
False
False
```

### Truthy Values

Most other values are considered `True`:

```python
bool(True)
bool(1)
bool(-1)
bool('hello')
bool([1, 2])
bool({'a': 1})
```

```output
True
True
True
True
True
True
```

## Relevant links

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Blog: Python Data Types](/blog/python-data-types)
- [all()](/builtin/all)
- [any()](/builtin/any)
- [int()](/builtin/int)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [str()](/builtin/str)

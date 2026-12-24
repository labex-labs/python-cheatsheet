---
title: Python len() built-in function - Python Cheat Sheet
description: Return the length (the number of items) of an object. The argument may be a sequence (such as a string, bytes, tuple, list, or range) or a collection (such as a dictionary, set, or frozen set).
---

# Python len() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#len)**
>
> Return the length (the number of items) of an object. The argument may be a sequence (such as a string, bytes, [tuple](/builtin/tuple), [list](/builtin/list), or [range](/builtin/range)) or a collection (such as a [dictionary](/builtin/dict), [set](/builtin/set), or [frozen set](/builtin/frozenset)).

## Introduction

The `len()` function in Python is a built-in function that returns the number of items (length) in an object. The object can be a sequence (like a string, list, tuple) or a collection (like a dictionary or set).

## Example

Return the the number of items of an object:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Test of emptiness

> **Test of emptiness**
>
> Test of emptiness of strings, lists, dictionaries, etc., should not use
> `len`, but prefer direct boolean evaluation.

```python
a = [1, 2, 3]

# bad
if len(a) > 0:  # evaluates to True
    print("the list is not empty!")

# good
if a:  # evaluates to True
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Dictionaries](/cheatsheet/dictionaries)
- [Cheat Sheet: Sets](/cheatsheet/sets)
- [Blog: Python Data Types](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

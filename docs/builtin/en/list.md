---
title: Python list() built-in function - Python Cheat Sheet
description: Rather than being a function, list is actually a mutable sequence type, as documented in Lists and Sequence Types — list, tuple, range.
---

# Python list() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#list)**
>
> Rather than being a function, list is actually a mutable sequence type, as documented in Lists and Sequence Types — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Introduction

In Python, `list` is not a function but a built-in mutable sequence type. This means it's a data structure that can hold an ordered collection of items, and you can change its contents. You can create a list using square brackets `[]` or the `list()` constructor.

## Examples

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Comprehensions Step-by-Step](/blog/python-comprehensions-step-by-step)
- [Blog: Python Data Types](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

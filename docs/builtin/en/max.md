---
title: Python max() built-in function - Python Cheat Sheet
description: Return the largest item in an iterable or the largest of two or more arguments.
---

# Python max() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#max)**
>
> Return the largest item in an iterable or the largest of two or more arguments.

## Introduction

The `max()` function can be used in two ways:

1. With an iterable (like a [list](/builtin/list) or [tuple](/builtin/tuple)), it returns the largest item.
2. With two or more arguments, it returns the largest of them.

### Examples

**Finding the max in an iterable:**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**Finding the max of several arguments:**

```python
print(max(10, 20, 5))
```

```output
20
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

---
title: Python min() built-in function - Python Cheat Sheet
description: Return the smallest item in an iterable or the smallest of two or more arguments.
---

# Python min() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#min)**
>
> Return the smallest item in an iterable or the smallest of two or more arguments.

## Introduction

The `min()` function is the counterpart to [max()](/builtin/max). It can be used in two ways:

1. With an iterable (like a [list](/builtin/list) or [tuple](/builtin/tuple)), it returns the smallest item.
2. With two or more arguments, it returns the smallest of them.

### Examples

**Finding the min in an iterable:**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**Finding the min of several arguments:**

```python
print(min(10, 20, 5))
```

```output
5
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

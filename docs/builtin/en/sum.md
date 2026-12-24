---
title: Python sum() built-in function - Python Cheat Sheet
description: Sums start and the items of an iterable from left to right and returns the total. The iterable’s items are normally numbers, and the start value is not allowed to be a string.
---

# Python sum() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#func-sum)**
>
> Sums start and the items of an iterable from left to right and returns the total. The iterable’s items are normally numbers, and the start value is not allowed to be a string.

## Introduction

The `sum()` function calculates the sum of all items in an iterable (like a list or tuple). You can also provide an optional `start` value, which is added to the total.

### Examples

**Summing a list of numbers:**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Summing with a starting value:**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Data Types](/blog/python-data-types)
- [Module: itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

---
title: Python sorted() built-in function - Python Cheat Sheet
description: Return a new sorted list from the items in iterable.
---

# Python sorted() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#sorted)**
>
> Return a new sorted list from the items in iterable.

## Introduction

The `sorted()` function returns a new sorted list from the items in an iterable. It does not modify the original iterable.

You can also use the `reverse` parameter to sort in descending order.

### Examples

**Sorting a list of numbers:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Sorting a list of strings:**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**Sorting in reverse order:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Dictionaries](/cheatsheet/dictionaries)
- [Cheat Sheet: Functions (for key argument)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

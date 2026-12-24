---
title: Python set() built-in function - Python Cheat Sheet
description: Return a new set object, optionally with elements taken from iterable. set is a built-in class. See set and Set Types — set, frozenset for documentation about this class.
---

# Python set() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#set)**
>
> Return a new set object, optionally with elements taken from iterable. set is a built-in class. See [set](/cheatsheet/sets) and Set Types — set, frozenset for documentation about this class.

## Introduction

The `set()` constructor creates a new set. A set is an unordered collection of unique elements. You can create an empty set, or create a set from an iterable.

### Examples

**Create an empty set:**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Create a set from a list (duplicates are removed):**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Relevant links

- [Cheat Sheet: Sets](/cheatsheet/sets)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Sets - What, Why, How](/blog/python-sets-what-why-how)
- [Blog: Python Data Types](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

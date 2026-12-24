---
title: Python tuple() built-in function - Python Cheat Sheet
description: Rather than being a function, tuple is actually an immutable sequence type, as documented in Tuples and Sequence Types — list, tuple, range.
---

# Python tuple() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#tuple)**
>
> Rather than being a function, tuple is actually an immutable sequence type, as documented in Tuples and Sequence Types — list, tuple, range.

## Introduction

While `tuple` is technically a type, it can be used like a function to create tuples. Tuples are immutable sequences, meaning they cannot be changed after they are created.

The `tuple()` constructor can be used to create an empty tuple or to convert an iterable (like a list) into a tuple.

### Examples

**Create an empty tuple:**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Create a tuple from a list:**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: \*args and \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog: Python Data Types](/blog/python-data-types)
- [Blog: \*args and \*\*kwargs Explained](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

---
title: Python dict() built-in function - Python Cheat Sheet
description: Create a new dictionary. The dict object is the dictionary class. See dict and Mapping Types — dict for documentation about this class.
---

# Python dict() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Create a new dictionary. The `dict` object is the dictionary class.

The `dict()` constructor in Python is a versatile way to create dictionaries.

You can create an empty dictionary, or create a dictionary from keyword arguments or from an [iterable](/builtin/iter) of key-value pairs.

## Examples

**Creating an empty dictionary:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Creating a dictionary with keyword arguments:**

```python
# Using keyword arguments
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Creating a dictionary from an iterable:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Creating an empty dictionary:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Relevant links

- [`iter()`](/builtin/iter)
- [Dictionaries](/cheatsheet/dictionaries)
- [Python Data Types](/blog/python-data-types)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

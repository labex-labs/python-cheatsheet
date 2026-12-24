---
title: Python str() built-in function - Python Cheat Sheet
description: Return a string version of object. If object is not provided, returns the empty string. Otherwise, the behavior of str() depends on whether encoding or errors is given.
---

# Python str() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#func-str)**
>
> Return a string version of object. If object is not provided, returns the empty string. Otherwise, the behavior of str() depends on whether encoding or errors is given.

## Introduction

The `str()` function in Python is a built-in function that returns a string version of an object. If no object is provided, it returns an empty string. It's a versatile function for converting other data types to strings.

## Examples

```python
# transform an integer to a string
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transform a float to string
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# return an empty string
str()
```

```output
''
```

## Relevant links

- [Cheat Sheet: Manipulating Strings](/cheatsheet/manipulating-strings)
- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [Blog: Python Data Types](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

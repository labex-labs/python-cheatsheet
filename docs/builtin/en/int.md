---
title: Python int() built-in function - Python Cheat Sheet
description: Return an integer object constructed from a number or string x, or return 0 if no arguments are given.
---

# Python int() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#int)**
>
> Return an integer object constructed from a number or string x, or return 0 if no arguments are given.

## Introduction

The `int()` function in Python is a built-in function that allows you to convert a value into an integer. It can take a string or a number as an argument and will return the integer equivalent. This is particularly useful when you need to perform mathematical operations that require whole numbers or when you need to ensure that a value is of the integer type.

## Examples

```python
# transform a string to an integer
from_integer = int('29')
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'int'>
```

```python
# transform a float to integer
from_float = int(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3
<class 'int'>
```

```python
# return 0 if no arguments are given
int()
```

```output
0
```

## Relevant links

- [float()](/builtin/float)
- [str()](/builtin/str)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [bin()](/builtin/bin)
- [Python Data Types](/blog/python-data-types)
- [bool()](/builtin/bool)
- [complex()](/builtin/complex)

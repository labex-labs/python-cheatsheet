---
title: Python bin() built-in function - Python Cheat Sheet
description: Convert an integer number to a binary string prefixed with “0b”. The result is a valid Python expression. If x is not a Python int object, it has to define an __index__() method that returns an integer.
---

# Python bin() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#bin)**
>
> Convert an integer number to a binary string prefixed with “0b”. The result is a valid Python expression. If x is not a Python int object, it has to define an `__index__()` method that returns an integer.

## Introduction

The `bin()` function converts an integer into its binary representation. The resulting string is prefixed with "0b" to indicate that it's a binary number.

### Examples

Here are a few examples of how to use `bin()`:

```python
# Convert integers to binary
print(bin(2))
print(bin(7))
print(bin(1))
print(bin(10))
print(bin(100))
print(bin(1000))
```

```output
0b10
0b111
0b1
0b1010
0b1100100
0b1111101000
```

## Relevant links

- [Blog: Python Data Types](/blog/python-data-types)
- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [int()](/builtin/int)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [format()](/builtin/format)

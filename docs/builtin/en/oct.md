---
title: Python oct() built-in function - Python Cheat Sheet
description: Convert an integer number to an octal string prefixed with “0o”. The result is a valid Python expression. If x is not a Python int object, it has to define an __index__() method that returns an integer.
---

# Python oct() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#oct)**
>
> Convert an integer number to an octal string prefixed with “0o”. The result is a valid Python expression. If x is not a Python [int](/builtin/int) object, it has to define an __index__() method that returns an integer.

## Introduction

The `oct()` function converts an integer into its octal representation. The resulting string is prefixed with "0o" to indicate that it's an octal number.

### Examples

Here are a few examples of how to use `oct()`:

```python
# Convert integers to octal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## Relevant links

- [Blog: Python Data Types](/blog/python-data-types)
- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

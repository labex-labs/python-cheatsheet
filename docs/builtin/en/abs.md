---
title: Python abs() built-in function - Python Cheat Sheet
description: Return the absolute value of a number. The argument may be an integer, a floating point number, or an object implementing __abs__(). If the argument is a complex number, its magnitude is returned.
---

# Python abs() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#abs)**
>
> Return the absolute value of a number. The argument may be an integer, a floating point number, or an object implementing `__abs__()`. If the argument is a complex number, its magnitude is returned.

## Introduction

The `abs()` function in Python is a built-in function that returns the absolute value of a number. It can handle integers, floating-point numbers, and even complex numbers (returning their magnitude). This function is useful when you need to ensure a value is positive, regardless of its original sign.

### Examples

```python
# For integers
abs(-1)
abs(0)

# For floats
abs(-3.14)

# For complex numbers (returns magnitude)
abs(3 + 4j)

# For other number systems
abs(0x10)  # Hexadecimal
abs(0b10)  # Binary
abs(0o20)  # Octal
```

```output
1
0
3.14
5.0
16
2
16
```

## Relevant links

- [Blog: Python Data Types](/blog/python-data-types)
- [pow()](/builtin/pow)
- [round()](/builtin/round)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [complex()](/builtin/complex)

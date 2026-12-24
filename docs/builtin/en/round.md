---
title: Python round() built-in function - Python Cheat Sheet
description: Return number rounded to ndigits precision after the decimal point. If ndigits is omitted or is None, it returns the nearest integer to its input.
---

# Python round() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#round)**
>
> Return number rounded to ndigits precision after the decimal point. If ndigits is omitted or is None, it returns the nearest integer to its input.

## Introduction

The `round()` function rounds a number to a specified number of decimal places. If the number of decimal places is not specified, it rounds to the nearest integer.

Note that `round()` uses "round half to even" for numbers ending in .5, which means it will round to the nearest even integer.

### Examples

```python
# Round to the nearest integer
print(round(3.14))
print(round(3.8))

# Round to a specified number of decimal places
print(round(3.14159, 2))

# "Round half to even"
print(round(2.5))
print(round(3.5))
```

```output
3
4
3.14
2
4
```

## Relevant links

- [Blog: Python Data Types](/blog/python-data-types)
- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [format()](/builtin/format)
- [abs()](/builtin/abs)
- [float()](/builtin/float)
- [int()](/builtin/int)

---
title: Python complex() built-in function - Python Cheat Sheet
description: Return a complex number with the value real + imag*1j or convert a string or number to a complex number. [...] Each argument may be any numeric type (including complex). If imag is omitted, it defaults to zero and the constructor serves as a numeric conversion like int and float. If both arguments are omitted, returns 0j.
---

# Python complex() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#complex)**
>
> Return a complex number with the value real + imag*1j or convert a string or number to a complex number. [...] Each argument may be any numeric type (including complex). If imag is omitted, it defaults to zero and the constructor serves as a numeric conversion like [`int()`](/builtin/int) and [`float()`](/builtin/float). If both arguments are omitted, returns 0j.

## Introduction

The `complex()` function creates a complex number. It can take a real and an imaginary part as arguments. If only one argument is provided, it's considered the real part, and the imaginary part is zero.

## Examples

```python
# Create a complex number with real and imaginary parts
print(complex(3, 4))

# Create a complex number with only a real part
print(complex(5))

# Create a complex number from a string
print(complex("2+3j"))
```

```output
(3+4j)
(5+0j)
(2+3j)
```

## Relevant links

- [Blog: Python Data Types](/blog/python-data-types)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [abs()](/builtin/abs)
- [pow()](/builtin/pow)

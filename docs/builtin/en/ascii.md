---
title: Python ascii() built-in function - Python Cheat Sheet
description: As repr(), return a string containing a printable representation of an object, but escape the non-ASCII characters in the string returned by repr() using \\x, \\u, or \\U escapes.
---

# Python ascii() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#ascii)**
>
> As `repr()`, return a string containing a printable representation of an object, but escape the non-ASCII characters in the string returned by `repr()` using `\x`, `\u`, or `\U` escapes.

## Introduction

The `ascii()` function in Python is a built-in function that returns a string containing a printable representation of an object, similar to `repr()`. However, `ascii()` escapes any non-ASCII characters with `\x`, `\u`, or `\U` escape sequences. This is useful for ensuring that a string is safe to be used in an ASCII-only environment.

## Examples

```python
# For an ASCII character, it's the same as repr()
ascii('A')

# For a non-ASCII character, it gets escaped
ascii('ë')

# For comparison, repr() would not escape it
repr('ë')

# It works on iterables too
ascii(['A', 'ë'])
```

```output
'A'
'\\xeb'
'ë'
['A', '\\xeb']
```

## Relevant links

- [Cheat Sheet: Manipulating Strings](/cheatsheet/manipulating-strings)
- [Blog: Python Data Types](/blog/python-data-types)
- [repr()](/builtin/repr)
- [str()](/builtin/str)
- [bytes()](/builtin/bytes)
- [chr()](/builtin/chr)
- [ord()](/builtin/ord)

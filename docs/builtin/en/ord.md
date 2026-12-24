---
title: Python ord() built-in function - Python Cheat Sheet
description: Given a string representing one Unicode character, return an integer representing the Unicode code point of that character.
---

# Python ord() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#ord)**
>
> Given a string representing one Unicode character, return an integer representing the Unicode code point of that character.

## Introduction

The `ord()` function is the inverse of [chr()](/builtin/chr). It takes a single character string and returns its Unicode code point, which is an integer.

### Examples

```python
# Get the Unicode code point of a character
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## Relevant links

- [Cheat Sheet: Manipulating Strings](/cheatsheet/manipulating-strings)
- [Blog: Python Data Types](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

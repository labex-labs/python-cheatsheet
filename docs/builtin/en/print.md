---
title: Python print() built-in function - Python Cheat Sheet
description: Print objects to the text stream file, separated by sep and followed by end. sep, end, file, and flush, if present, must be given as keyword arguments.
---

# Python print() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#print)**
>
> Print objects to the text stream file, separated by sep and followed by end. sep, end, file, and flush, if present, must be given as keyword arguments.

## Introduction

The `print()` function writes the value of the argument(s) it is given. [...] it handles multiple arguments, floating point-quantities, and strings. Strings are printed without quotes, and a space is inserted between items, so you can format things nicely:

```python
print('Hello world!')
```

```output
Hello world!
```

```python
a = 1
print('Hello world!', a)
```

```output
Hello world! 1
```

## The end keyword

The keyword argument `end` can be used to avoid the newline after the output, or end the output with a different string:

```python
phrase = ['printed', 'with', 'a', 'dash', 'in', 'between']
for word in phrase:
    print(word, end='-')
```

```output
printed-with-a-dash-in-between-
```

## The sep keyword

The keyword `sep` specify how to separate the objects, if there is more than one:

```python
print('cats', 'dogs', 'mice', sep=',')
```

```output
cats,dogs,mice
```

## Relevant links

- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [Cheat Sheet: Manipulating Strings](/cheatsheet/manipulating-strings)
- [format()](/builtin/format)
- [input()](/builtin/input)
- [open()](/builtin/open)
- [str()](/builtin/str)
- [repr()](/builtin/repr)

---
title: Python bytearray() built-in function - Python Cheat Sheet
description: Return a new array of bytes. The bytearray class is a mutable sequence of integers in the range [...]. It has most of the usual methods of mutable sequences, described in Mutable Sequence Types, as well as most methods that the bytes type has [...]
---

# Python bytearray() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#bytearray)**
>
> Return a new array of bytes. The bytearray class is a mutable sequence of integers in the range [...]. It has most of the usual methods of mutable sequences, described in Mutable Sequence Types, as well as most methods that the bytes type has [...].

## Introduction

The `bytearray()` function returns a new array of bytes. This object is a mutable sequence of integers in the range 0 <= x < 256. It's essentially a mutable version of the `bytes` object, which means you can change its contents after it's created. This is useful for handling binary data that needs to be modified in place.

## Examples

```python
# Create a bytearray from a string with a specific encoding
ba1 = bytearray("hello", "utf-8")
print(ba1)
```

```output
bytearray(b'hello')
```

```python
# Create a bytearray from a list of integers
ba2 = bytearray([72, 101, 108, 108, 111])
print(ba2)
```

```output
bytearray(b'Hello')
```

```python
# Modify a bytearray (it's mutable)
ba2[0] = 104  # ASCII for 'h'
ba2.append(33)  # ASCII for '!'
print(ba2)
```

```output
bytearray(b'hello!')
```

## Relevant links

- [Cheat Sheet: Reading and Writing Files](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Blog: Python Data Types](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [str()](/builtin/str)
- [memoryview()](/builtin/memoryview)
- [open()](/builtin/open)
- [int()](/builtin/int)

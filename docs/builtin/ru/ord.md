---
title: 'Встроенная функция Python ord() - Шпаргалка по Python'
description: 'Возвращает целое число, представляющее код Unicode для заданного символа Unicode.'
---

# Встроенная функция Python ord()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#ord)**
>
> Принимая строку, представляющую один символ Unicode, возвращает целое число, представляющее кодовую точку этого символа Unicode.

## Introduction

Функция `ord()` является обратной к [chr()](/builtin/chr). Она принимает строку из одного символа и возвращает его кодовую точку Unicode, которая является целым числом.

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

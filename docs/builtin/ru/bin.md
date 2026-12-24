---
title: 'Встроенная функция Python bin() - Шпаргалка по Python'
description: 'Преобразует целое число в двоичную строку с префиксом «0b». Результат является допустимым выражением Python. Если x не является объектом int Python, он должен определить метод __index__(), возвращающий целое число.'
---

# Встроенная функция Python bin()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#bin)**
>
> Преобразует целое число в двоичную строку с префиксом «0b». Результат является допустимым выражением Python. Если x не является объектом Python int, он должен определить метод `__index__()`, который возвращает целое число.

## Introduction

Функция `bin()` преобразует целое число в его двоичное представление. Результирующая строка имеет префикс "0b", чтобы указать, что это двоичное число.

### Examples

Вот несколько примеров использования `bin()`:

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

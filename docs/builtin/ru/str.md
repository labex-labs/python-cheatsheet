---
title: 'Встроенная функция Python str() - Шпаргалка по Python'
description: 'Возвращает строковую версию объекта. Если объект не предоставлен, возвращает пустую строку. В противном случае поведение str() зависит от того, указаны ли кодировка или ошибки.'
---

# Встроенная функция Python str()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#func-str)**
>
> Возвращает строковое представление объекта. Если объект не предоставлен, возвращает пустую строку. В противном случае поведение str() зависит от того, указаны ли кодировка (encoding) или ошибки (errors).

## Introduction

Встроенная функция `str()` в Python возвращает строковое представление объекта. Если объект не предоставлен, она возвращает пустую строку. Это универсальная функция для преобразования других типов данных в строки.

## Examples

```python
# transform an integer to a string
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transform a float to string
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# return an empty string
str()
```

```output
''
```

## Relevant links

- [Cheat Sheet: Манипулирование строками](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Форматирование строк](/cheatsheet/string-formatting)
- [Blog: Типы данных Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

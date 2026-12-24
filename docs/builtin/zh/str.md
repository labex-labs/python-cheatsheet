---
title: 'Python str() 内置函数 - Python 速查表'
description: '返回对象的字符串版本。如果未提供对象，则返回空字符串。否则，str() 的行为取决于是否提供了编码或错误处理参数。'
---

# Python str() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#func-str)**
>
> 返回对象的字符串版本。如果未提供对象，则返回空字符串。否则，str() 的行为取决于是否提供了 encoding 或 errors。

## 简介

Python 中的 `str()` 函数是一个内置函数，它返回对象的字符串版本。如果未提供任何对象，它将返回一个空字符串。它是将其他数据类型转换为字符串的多功能函数。

## 示例

```python
# 将整数转换为字符串
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# 转换为字符串的浮点数
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# 返回一个空字符串
str()
```

```output
''
```

## 相关链接

- [速查表：字符串操作](/cheatsheet/manipulating-strings)
- [速查表：字符串格式化](/cheatsheet/string-formatting)
- [博客：Python 数据类型](/blog/python-data-types)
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

---
title: 'Python 内置函数 type() - Python 速查表'
description: '当只有一个参数时，返回对象的类型。返回值是一个类型对象，通常与 object.__class__返回的对象相同。'
---

# Python type() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#type)**
>
> 当只有一个参数时，返回对象的类型。返回值是一个类型对象，通常与 object.__class__ 返回的对象相同。

## 简介

Python 中的 `type()` 函数是一个内置函数，用于返回对象的类型。它是理解你在 Python 中处理的数据类型的基本工具。

## 示例

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## 相关链接

- [Python 数据类型](/blog/python-data-types/)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

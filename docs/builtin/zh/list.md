---
title: 'Python list() 内置函数 - Python 速查表'
description: 'list 实际上是一个可变序列类型，而非函数，如“列表和序列类型 — list, tuple, range”中所述。'
---

# Python list() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#list)**
>
> `list` 不是一个函数，而是一个可变序列类型，如 Lists and Sequence Types — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range) 中所述。

## 简介

在 Python 中，`list` 不是一个函数，而是一个内置的可变序列类型。这意味着它是一种可以容纳有序项目集合的数据结构，并且您可以更改其内容。您可以使用方括号 `[]` 或 `list()` 构造函数来创建列表。

## 示例

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## 相关链接

- [速查表：列表和元组](/cheatsheet/lists-and-tuples)
- [速查表：推导式](/cheatsheet/comprehensions)
- [博客：Python 推导式分步指南](/blog/python-comprehensions-step-by-step)
- [博客：Python 数据类型](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

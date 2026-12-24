---
title: 'Python len() 内置函数 - Python 速查表'
description: '返回对象的长度（项数）。参数可以是序列（如字符串、字节、元组、列表或范围）或集合（如字典、集合或冻结集合）。'
---

# Python len() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#len)**
>
> 返回对象的长度（项数）。参数可以是序列（如字符串、字节、[元组](/builtin/tuple)、[列表](/builtin/list) 或 [范围](/builtin/range)）或集合（如[字典](/builtin/dict)、[集合](/builtin/set) 或 [冻结集合](/builtin/frozenset)）。

## 简介

Python 中的 `len()` 函数是一个内置函数，用于返回对象中的项数（长度）。该对象可以是序列（如字符串、列表、元组）或集合（如字典或集合）。

## 示例

返回对象的项数：

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## 判空测试

> **判空测试**
>
> 字符串、列表、字典等的判空测试不应使用
> `len`，而应优先使用直接的布尔值评估。

```python
a = [1, 2, 3]

# 差
if len(a) > 0:  # 评估为 True
    print("the list is not empty!")

# 好
if a:  # 评估为 True
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## 相关链接

- [备忘单：列表和元组](/cheatsheet/lists-and-tuples)
- [备忘单：字典](/cheatsheet/dictionaries)
- [备忘单：集合](/cheatsheet/sets)
- [博客：Python 数据类型](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

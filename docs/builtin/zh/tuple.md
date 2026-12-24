---
title: 'Python tuple() 内置函数 - Python 速查表'
description: 'tuple 实际上是一种不可变序列类型，而非函数，如《元组和序列类型 — list、tuple、range》中所述。'
---

# Python tuple() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#tuple)**
>
> tuple 实际上是一个不可变序列类型，而不是一个函数，如在 元组和序列类型 — list, tuple, range 中所述。

## 简介

虽然 `tuple` 技术上是一个类型，但它可以像函数一样使用来创建元组。元组是不可变序列，意味着它们在创建后不能被更改。

`tuple()` 构造函数可用于创建一个空元组或将一个可迭代对象（如列表）转换为元组。

### 示例

**创建一个空元组：**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**从列表中创建一个元组：**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## 相关链接

- [速查表：列表和元组](/cheatsheet/lists-and-tuples)
- [速查表：\*args 和 \*\*kwargs](/cheatsheet/args-and-kwargs)
- [博客：Python 数据类型](/blog/python-data-types)
- [博客：\*args 和 \*\*kwargs 解释](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

---
title: 'Python frozenset() 内置函数 - Python 速查表'
description: '返回一个新的 frozenset 对象，可选地包含来自可迭代对象的元素。frozenset 是一个内置类。有关此类文档，请参阅 frozenset 和集合类型 — set, frozenset。'
---

# Python frozenset() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#frozenset)**
>
> 返回一个新的 frozenset 对象，可选地包含从可迭代对象中获取的元素。 [frozenset](/builtin/frozenset) 是一个内置类。有关此类文档，请参阅 [frozenset](/builtin/frozenset) 和 Set Types — [set](/builtin/set), [frozenset](/builtin/frozenset)。

## 简介

Python 中的 `frozenset()` 函数是一个内置函数，它从可迭代对象创建了一个不可变的、可哈希的集合。与常规的 `set` 不同，`frozenset` 在创建后不能被修改，这意味着你不能添加或删除元素。这种不可变性使其适合用作字典的键或另一个集合中的元素。

## 示例

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## 相关链接

- [`set()`](/builtin/set)
- [集合 (Sets)](/cheatsheet/sets)
- [Python 集合：是什么、为什么以及如何使用](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

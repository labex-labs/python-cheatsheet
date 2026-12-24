---
title: 'Python set() 内置函数 - Python 速查表'
description: '返回一个新的 set 对象，可选地包含来自可迭代对象的元素。set 是一个内置类。有关此类文档，请参阅 set 和 Set 类型 — set, frozenset。'
---

# Python set() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#set)**
>
> 返回一个新的 set 对象，可选地包含从可迭代对象中获取的元素。set 是一个内置类。有关此类文档，请参阅 [set](/cheatsheet/sets) 和 Set Types — set, frozenset。

## 简介

`set()` 构造函数创建一个新的 set。Set 是唯一元素的无序集合。您可以创建一个空 set，或者从可迭代对象创建 set。

### 示例

**创建一个空 set：**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**从列表中创建一个 set（移除重复项）：**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## 相关链接

- [备忘单：Set](/cheatsheet/sets)
- [备忘单：推导式](/cheatsheet/comprehensions)
- [博客：Python Set - 是什么、为什么、如何使用](/blog/python-sets-what-why-how)
- [博客：Python 数据类型](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

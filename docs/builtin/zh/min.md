---
title: 'Python min() 内置函数 - Python 速查表'
description: '返回可迭代对象中的最小项或两个或多个参数中的最小值。'
---

# Python min() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#min)**
>
> 返回可迭代对象中的最小项，或两个或多个参数中的最小值。

## 简介

`min()` 函数是 [max()](/builtin/max) 的对应函数。它有两种用法：

1. 配合可迭代对象（如 [列表](/builtin/list) 或 [元组](/builtin/tuple)）使用时，它返回最小的项。
2. 传入两个或多个参数时，它返回其中最小的一个。

### 示例

**在可迭代对象中查找最小值：**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**在多个参数中查找最小值：**

```python
print(min(10, 20, 5))
```

```output
5
```

## 相关链接

- [速查表：列表和元组](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

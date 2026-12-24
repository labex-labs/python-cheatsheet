---
title: 'Python max() 内置函数 - Python 速查表'
description: '返回可迭代对象中的最大项或两个或多个参数中的最大值。'
---

# Python max() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#max)**
>
> 返回可迭代对象中最大的项，或返回两个或多个参数中最大的一个。

## 简介

`max()` 函数有两种用法：

1. 配合可迭代对象（如 [列表](/builtin/list) 或 [元组](/builtin/tuple)）使用时，它返回最大的项。
2. 配合两个或多个参数使用时，它返回其中最大的那个。

### 示例

**在可迭代对象中查找最大值：**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**在多个参数中查找最大值：**

```python
print(max(10, 20, 5))
```

```output
20
```

## 相关链接

- [备忘单：列表和元组](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

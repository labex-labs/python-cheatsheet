---
title: 'Python sorted() 内置函数 - Python 速查表'
description: '从可迭代对象中的元素返回一个新排序的列表。'
---

# Python sorted() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#sorted)**
>
> 从可迭代对象中的元素返回一个新的已排序列表。

## 简介

`sorted()` 函数从可迭代对象中的元素返回一个新的已排序列表。它不会修改原始可迭代对象。

您也可以使用 `reverse` 参数以降序排序。

### 示例

**排序数字列表：**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**排序字符串列表：**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**降序排序：**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## 相关链接

- [备忘单：列表和元组](/cheatsheet/lists-and-tuples)
- [备忘单：字典](/cheatsheet/dictionaries)
- [备忘单：函数 (关于 key 参数)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

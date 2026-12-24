---
title: 'Python dict() 内置函数 - Python 速查表'
description: '创建新字典。dict 对象是字典类。有关此类文档，请参阅 dict 和 Mapping Types — dict。'
---

# Python dict() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> 创建一个新的字典。`dict` 对象是字典类。

Python 中的 `dict()` 构造函数是创建字典的多功能方法。

你可以创建一个空字典，或者根据关键字参数或键值对的可[迭代器](/builtin/iter)来创建字典。

## 示例

**创建一个空字典：**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**使用关键字参数创建字典：**

```python
# 使用关键字参数
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**根据可迭代对象创建字典：**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

创建一个空字典：

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## 相关链接

- [`iter()`](/builtin/iter)
- [字典 (Dictionaries)](/cheatsheet/dictionaries)
- [Python 数据类型](/blog/python-data-types)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

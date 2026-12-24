---
title: 'Python hasattr() 内置函数 - Python 速查表'
description: '参数为一个对象和一个字符串。如果字符串是对象属性的名称，则返回 True；否则返回 False。（此功能通过调用 getattr(object, name) 并检查是否引发 AttributeError 来实现。）'
---

# Python hasattr() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#hasattr)**
>
> 参数是一个对象和一个字符串。如果该字符串是对象某个属性的名称，则结果为 True，否则为 False。（这是通过调用 [getattr(object, name)](/builtin/getattr) 并检查它是否引发 AttributeError 来实现的。）

## 简介

`hasattr()` 函数检查一个对象是否具有给定的属性。它接受对象和属性名称（作为字符串）作为参数，如果属性存在则返回 `True`，否则返回 `False`。

### 示例

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## 相关链接

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [OOP 基础](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

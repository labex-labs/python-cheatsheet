---
title: 'Python bin() 内置函数 - Python 速查表'
description: '将整数转换为带“0b”前缀的二进制字符串。结果是有效的 Python 表达式。如果 x 不是 Python int 对象，则必须定义一个返回整数的 __index__() 方法。'
---

# Python bin() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#bin)**
>
> 将一个整数转换为带前缀“0b”的二进制字符串。结果是一个有效的 Python 表达式。如果 x 不是 Python int 对象，它必须定义一个返回整数的 `__index__()` 方法。

## 简介

`bin()` 函数将一个整数转换为其二进制表示形式。结果字符串以 "0b" 为前缀，表示它是一个二进制数。

### 示例

以下是使用 `bin()` 的几个示例：

```python
# Convert integers to binary
print(bin(2))
print(bin(7))
print(bin(1))
print(bin(10))
print(bin(100))
print(bin(1000))
```

```output
0b10
0b111
0b1
0b1010
0b1100100
0b1111101000
```

## 相关链接

- [博客：Python 数据类型](/blog/python-data-types)
- [备忘单：字符串格式化](/cheatsheet/string-formatting)
- [int()](/builtin/int)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [format()](/builtin/format)

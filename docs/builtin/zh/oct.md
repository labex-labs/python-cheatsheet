---
title: 'Python oct() 内置函数 - Python 速查表'
description: '将整数转换为带前缀“0o”的八进制字符串。结果是一个有效的 Python 表达式。如果 x 不是 Python int 对象，则它必须定义一个返回整数的 __index__() 方法。'
---

# Python oct() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#oct)**
>
> 将一个整数转换为一个以“0o”为前缀的八进制字符串。结果是一个有效的 Python 表达式。如果 x 不是一个 Python [int](/builtin/int) 对象，它必须定义一个返回整数的 __index__() 方法。

## 简介

`oct()` 函数将一个整数转换为其八进制表示形式。结果字符串以“0o”为前缀，表示它是一个八进制数。

### 示例

以下是使用 `oct()` 的几个示例：

```python
# Convert integers to octal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## 相关链接

- [博客：Python 数据类型](/blog/python-data-types)
- [备忘单：字符串格式化](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

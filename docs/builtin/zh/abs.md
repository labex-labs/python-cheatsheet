---
title: 'Python abs() 内置函数 - Python 速查表'
description: '返回数字的绝对值。参数可以是整数、浮点数或实现了 __abs__() 的对象。如果参数是复数，则返回其模。'
---

# Python abs() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#abs)**
>
> 返回一个数的绝对值。参数可以是整数、浮点数或实现了 `__abs__()` 的对象。如果参数是复数，则返回其模（magnitude）。

## 简介

Python 中的 `abs()` 函数是一个内置函数，用于返回一个数的绝对值。它可以处理整数、浮点数，甚至复数（返回其模）。当你需要确保一个值是正数时，无论其原始符号如何，这个函数都很有用。

### 示例

```python
# 对于整数
abs(-1)
abs(0)

# 对于浮点数
abs(-3.14)

# 对于复数（返回模）
abs(3 + 4j)

# 对于其他数字系统
abs(0x10)  # 十六进制
abs(0b10)  # 二进制
abs(0o20)  # 八进制
```

```output
1
0
3.14
5.0
16
2
16
```

## 相关链接

- [博客：Python 数据类型](/blog/python-data-types)
- [pow()](/builtin/pow)
- [round()](/builtin/round)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [complex()](/builtin/complex)

---
title: 'Python memoryview() 内置函数 - Python 速查表'
description: '返回从给定参数创建的“内存视图”对象。有关更多信息，请参阅内存视图。'
---

# Python memoryview() 内置函数

> **来自 [Python 3 文档](https://docs.python.org/3/library/functions.html#memoryview)**
>
> 从给定参数创建“内存视图”对象。有关更多信息，请参阅内存视图 (Memory Views)。

## 简介

`memoryview()` 函数从给定参数创建内存视图对象。内存视图允许您访问另一个对象（如 `[bytes](/builtin/bytes)` 或 `[bytearray](/builtin/bytearray)` 对象）的内存，而无需复制。这对于大型数据非常高效，因为它避免了内存复制。

### 示例

以下是使用 `memoryview()` 的方法：

```python
# Create a bytearray
data = bytearray(b'hello world')

# Create a memory view of the data
view = memoryview(data)

# Access the data through the view
print(view[0])  # ASCII for 'h'
print(view[6:11])  # a slice of the memory
print(view[6:11].tobytes())

# You can also modify the underlying data through the view
view[0] = 72  # ASCII for 'H'
print(data)
```

```output
104
<memory at 0x...>
b'world'
bytearray(b'Hello world')
```

## 相关链接

- [博客：Python 数据类型](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [bytearray()](/builtin/bytearray)

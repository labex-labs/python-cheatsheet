---
title: 'Python Args 和 Kwargs - Python 速查表'
description: 'args 和 kwargs 看起来可能令人畏惧，但实际上它们并不难理解，并且能赋予函数灵活性和可读性。'
labUrl: 'https://labex.io/zh/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Python Args 和 Kwargs

> **[Python args and kwargs Made Easy](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` 和 `**kwargs` 可能看起来令人畏惧，但事实是它们并不难理解，并且有能力为您的函数带来极大的灵活性。

## Args 和 Kwargs

`*args` 和 `**kwargs` 允许您在调用函数时传递不确定数量的位置参数和关键字参数。

```python
# 定义一个接受任意数量的位置参数和关键字参数的函数
def some_function(*args, **kwargs):
    pass

# 使用任意数量的位置参数调用
some_function(arg1, arg2, arg3)

# 使用任意数量的关键字参数调用
some_function(key1=arg1, key2=arg2, key3=arg3)

# 使用位置参数和关键字参数调用
some_function(arg, key1=arg1)

# 或者不带任何参数调用
some_function()
```

> **Python 惯例**
>
> `*args` 和 `**kwargs` 是惯例。它们不是解释器强制要求的，但被 Python 社区认为是良好的实践。

## args

您可以通过 `args` 变量访问*位置参数*：

```python
# *args 将位置参数收集到一个元组中
def some_function(*args):
    print(f'Arguments passed: {args} as {type(args)}')

# 传递多个参数 - 它们将被收集到 args 元组中
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passed: ('arg1', 'arg2', 'arg3') as <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
`*args` 将参数收集到什么数据类型中？

- [ ] 列表 (A list)
- [x] 元组 (A tuple)
- [ ] 字典 (A dictionary)
- [ ] 集合 (A set)

`*args` 参数将位置参数收集到一个元组中。这允许函数接受任意数量的位置参数。
:::

## kwargs

关键字参数通过 `kwargs` 变量访问：

```python
# **kwargs 将关键字参数收集到一个字典中
def some_function(**kwargs):
    print(f'keywords: {kwargs} as {type(kwargs)}')

# 传递关键字参数 - 它们将被收集到 kwargs 字典中
some_function(key1='arg1', key2='arg2')
```

```output
keywords: {'key1': 'arg1', 'key2': 'arg2'} as <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
`**kwargs` 将参数收集到什么数据类型中？

- [ ] 列表 (A list)
- [ ] 元组 (A tuple)
- [x] 字典 (A dictionary)
- [ ] 集合 (A set)

`**kwargs` 参数将关键字参数收集到一个字典中。这允许函数接受任意数量的关键字参数。
:::

## 调用函数时解包参数

`*` 将可迭代对象展开为位置参数，`**` 将映射展开为关键字参数。给同一参数重复传值会引发 `TypeError`。

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## 相关链接

- [函数 (Functions)](/cheatsheet/functions)
- [列表和元组 (Lists and Tuples)](/cheatsheet/lists-and-tuples)
- [Python 字典 (Python Dictionaries)](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

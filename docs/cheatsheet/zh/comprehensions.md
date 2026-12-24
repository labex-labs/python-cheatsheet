---
title: 'Python 列表推导式 - Python 速查表'
description: '列表推导式提供了一种简洁的创建列表的方法'
labUrl: 'https://labex.io/zh/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Python 列表推导式

列表推导式 (List Comprehensions) 是一种特殊的语法，它允许我们从其他列表中创建列表，在处理数字和包含一到两个嵌套 for 循环时非常有用。

> **摘自 Python 3 [教程](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> 列表推导式提供了一种简洁的方式来创建列表。 [...] 或者创建满足特定条件的数据子序列。

## 从循环到列表推导式

按照嵌套循环的顺序阅读各个 `for` 子句。先过滤每一行，再转换数据。循环后的 `if` 用来筛选元素，循环前的 `if ... else` 用来选择值。

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

如果只需求和，可以把生成器传给 `sum`，省去中间列表。

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## 列表推导式

这是我们使用 For 循环从现有集合创建新列表的方式：

```python
# 传统方法：使用 for 循环创建列表
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

这是我们使用列表推导式完成相同操作的方式：

```python
# 列表推导式：创建新列表的简洁方式
# 语法：[expression for item in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # 创建包含所有名字的列表
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
列表推导式的基本语法是什么？

- [x] `[expression for item in iterable]`
- [ ] `(expression for item in iterable)`
- [ ] `{expression for item in iterable}`
- [ ] `expression for item in iterable`

列表推导式使用方括号 `[]` 和语法 `[expression for item in iterable]`。它通过对每个项目应用表达式来创建一个新列表。
:::

我们可以对数字做同样的事情：

```python
# 嵌套列表推导式：从两个范围创建元组
# 等同于嵌套的 for 循环
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## 添加条件判断

如果我们想让 `new_list` 只包含以 C 开头的名字，使用 for 循环，我们会这样做：

```python
# 传统方法：使用 if 条件进行过滤
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # 过滤以 'C' 开头的名字
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

在列表推导式中，我们将 `if` 语句放在末尾：

```python
# 带条件的列表推导式：过滤项目
# 语法：[expression for item in iterable if condition]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
列表推导式中的 `if` 条件放在哪里？

- [ ] 在 `for` 关键字之前
- [x] 在 `for` 子句之后
- [ ] 在表达式内部
- [ ] 在方括号之前

在列表推导式中，`if` 条件位于 `for` 子句之后：`[expression for item in iterable if condition]`。这会根据条件过滤项目。
:::

要在列表推导式中使用 `if-else` 语句：

```python
# 带 if-else 的列表推导式：条件表达式
# 语法：[expression_if_true if condition else expression_if_false for item in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # 将偶数翻倍
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **集合和字典推导式**
>
> `list` 推导式的基础知识也适用于 **集合** (sets) 和 **字典** (dictionaries)。

## 集合推导式

```python
# 集合推导式：使用推导式语法创建集合
# 语法：{expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # 将所有字符串转换为大写
```

```output
{"ABC", "DEF"}
```

## 字典推导式

```python
# 字典推导式：交换键和值
# 语法：{key_expression: value_expression for item in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # 反转键值对
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
字典推导式使用什么语法？

- [ ] `[key: value for item in iterable]`
- [ ] `(key: value for item in iterable)`
- [x] `{key_expression: value_expression for item in iterable}`
- [ ] `{key, value for item in iterable}`

字典推导式使用花括号 `{}` 和语法 `{key_expression: value_expression for item in iterable}`，类似于列表推导式，但包含键值对。
:::

列表推导式可以从字典生成：

```python
# 从字典创建列表推导式：创建格式化的字符串
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # 格式化为 "KEY:value"
```

```output
['NAME:Pooka', 'AGE:5']
```

## 相关链接

- [Python 列表和元组](/cheatsheet/lists-and-tuples)
- [Python 集合](/cheatsheet/sets)
- [Python 字典](/cheatsheet/dictionaries)
- [数据类型](/cheatsheet/basics#数据类型)

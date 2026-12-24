---
title: 'Python 組み込み関数 max() - Python チートシート'
description: 'イテラブル内の最大項目、または 2 つ以上の引数の中で最大のものを返します。'
---

# Python max() 組み込み関数

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#max)**
>
> イテラブル内の最大の項目、または 2 つ以上の引数の中で最大のものを返します。

## Introduction

`max()` 関数は 2 通りの方法で使用できます。

1. イテラブル（[リスト](/builtin/list)や[タプル](/builtin/tuple)など）と共に使用する場合、最大の項目を返します。
2. 2 つ以上の引数と共に使用する場合、それらの中で最大のものを返します。

### Examples

**イテラブル内の最大値を見つける：**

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

**複数の引数の中から最大値を見つける：**

```python
print(max(10, 20, 5))
```

```output
20
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

---
title: 'Python 組み込み関数 sum() - Python チートシート'
description: '左から右へイテラブルの合計と要素を合計し、総和を返します。イテラブルの要素は通常数値であり、開始値に文字列を指定することはできません。'
---

# Python sum() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#func-sum)より**
>
> 合計は start とイテラブルの要素を左から右へ加算し、合計を返します。イテラブルの要素は通常数値であり、start 値に文字列を指定することはできません。

## Introduction

`sum()` 関数は、イテラブル（リストやタプルなど）内のすべての要素の合計を計算します。オプションで `start` 値を指定でき、これは合計に加算されます。

### Examples

**数値のリストの合計：**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**開始値を使用した合計：**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Relevant links

- [チートシート：リストとタプル](/cheatsheet/lists-and-tuples)
- [チートシート：内包表記](/cheatsheet/comprehensions)
- [ブログ：Python データ型](/blog/python-data-types)
- [モジュール：itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

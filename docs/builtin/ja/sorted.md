---
title: 'Python 組み込み関数 sorted() - Python チートシート'
description: 'イテラブルの要素から新しいソート済みリストを返します。'
---

# Python sorted() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#sorted)より**
>
> イテラブルの要素から新しいソート済みリストを返します。

## Introduction

`sorted()` 関数は、イテラブルの要素から新しいソート済みリストを返します。元のイテラブルは変更されません。

`reverse` パラメータを使用して、降順にソートすることもできます。

### Examples

**数値のリストのソート：**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**文字列のリストのソート：**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**逆順のソート：**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Relevant links

- [チートシート：リストとタプル](/cheatsheet/lists-and-tuples)
- [チートシート：辞書](/cheatsheet/dictionaries)
- [チートシート：関数 (key 引数について)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

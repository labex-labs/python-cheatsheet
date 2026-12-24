---
title: 'Python 組み込み関数 min() - Python チートシート'
description: 'イテラブル内の最小の要素、または 2 つ以上の引数の中で最小のものを返します。'
---

# Python min() 組み込み関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#min)より**
>
> イテラブル内の最小の項目、または 2 つ以上の引数の中で最小のものを返します。

## 導入

`min()` 関数は、[max()](/builtin/max) の対となる関数です。使用方法は 2 通りあります。

1. イテラブル（[リスト](/builtin/list) や [タプル](/builtin/tuple) など）と共に使用する場合、最小の項目を返します。
2. 2 つ以上の引数を指定して使用する場合、それらの中で最小のものを返します。

### 例

**イテラブル内の最小値を見つける：**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**複数の引数の中から最小値を見つける：**

```python
print(min(10, 20, 5))
```

```output
5
```

## 関連リンク

- [チートシート：リストとタプル](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

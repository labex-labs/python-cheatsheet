---
title: 'Python 組み込み関数 any() - Python チートシート'
description: 'イテラブルの要素のいずれかが真であれば True を返します。イテラブルが空の場合は False を返します。'
---

# Python any() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#any)より**
>
> イテラブルの要素のいずれかが真であれば True を返します。イテラブルが空の場合は False を返します。

## Introduction

Python の `any()` 関数はビルトイン関数であり、イテラブル内の少なくとも 1 つの要素が `True` であるかどうかをチェックします。いずれかの要素が真と評価されれば `True` を返し、イテラブルが空であるか、すべての要素が偽である場合は `False` を返します。これは、コレクション内のいずれかの項目によって条件が満たされているかどうかを素早く判断する場合に役立ちます。

## Examples

```python
# すべての値が偽 (falsy)
any([0, '', False])

# 1 つの真 (truthy) の値 (2) を含む
any([0, 2, False])

# 空のイテラブルは False と見なされる
any([])
```

```output
False
True
False
```

## Relevant links

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Data Types](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

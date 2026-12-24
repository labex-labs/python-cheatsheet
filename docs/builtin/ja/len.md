---
title: 'Python 組み込み関数 len() - Python チートシート'
description: 'オブジェクトの長さ（アイテム数）を返します。引数には、シーケンス（文字列、バイト、タプル、リスト、範囲など）またはコレクション（辞書、セット、フローズンセットなど）を指定できます。'
---

# Python len() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#len)より**
>
> オブジェクトの長さ（アイテム数）を返します。引数は、シーケンス（文字列、バイト、[tuple](/builtin/tuple)、[list](/builtin/list)、または[range](/builtin/range)など）またはコレクション（[dictionary](/builtin/dict)、[set](/builtin/set)、または[frozen set](/builtin/frozenset)など）のいずれかです。

## Introduction

Python の `len()` 関数は、オブジェクト内のアイテム数（長さ）を返すビルトイン関数です。オブジェクトは、シーケンス（文字列、リスト、タプルなど）またはコレクション（辞書やセットなど）のいずれかです。

## Example

オブジェクトのアイテム数を返します：

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Test of emptiness

> **空のテスト**
>
> 文字列、リスト、辞書などの空のテストには
> `len` を使用せず、直接的なブール値評価を優先すべきです。

```python
a = [1, 2, 3]

# bad
if len(a) > 0:  # True と評価される
    print("the list is not empty!")

# good
if a:  # True と評価される
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## Relevant links

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Dictionaries](/cheatsheet/dictionaries)
- [Cheat Sheet: Sets](/cheatsheet/sets)
- [Blog: Python Data Types](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

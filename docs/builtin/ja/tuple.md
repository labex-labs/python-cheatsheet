---
title: 'Python 組み込み関数 tuple() - Python チートシート'
description: 'tuple は関数ではなく、タプルとシーケンス型（list、tuple、range）で文書化されている不変のシーケンス型です。'
---

# Python tuple() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#tuple)より**
>
> tuple は関数というより、実際にはイミュータブルなシーケンス型であり、Tuples and Sequence Types — list, tuple, range で文書化されています。

## Introduction

`tuple` は技術的には型ですが、タプルを作成するために関数のように使用できます。タプルはイミュータブルなシーケンスであり、一度作成されると変更できません。

`tuple()` コンストラクタを使用して、空のタプルを作成したり、イテラブル（リストなど）をタプルに変換したりできます。

### Examples

**空のタプルを作成する：**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**リストからタプルを作成する：**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Relevant links

- [Cheat Sheet: リストとタプル](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: \*args と \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog: Python データ型](/blog/python-data-types)
- [Blog: \*args と \*\*kwargs の解説](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

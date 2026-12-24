---
title: 'Python 組み込み関数 slice() - Python チートシート'
description: 'range(start, stop, step) で指定されたインデックスのセットを表すスライスオブジェクトを返します。start と step 引数はデフォルトで None になります。スライスオブジェクトは、引数の値（またはそのデフォルト値）を返す読み取り専用のデータ属性 start、stop、step を持ちます。'
---

# Python slice() 組み込み関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#slice)より**
>
> range(start, stop, step) によって指定されたインデックスのセットを表す slice オブジェクトを返します。start および step 引数は None でデフォルトされます。Slice オブジェクトは、引数の値（またはそのデフォルト値）を単に返す、読み取り専用のデータ属性 start、stop、および step を持ちます。

## Introduction

Python の `slice()` 関数は、リスト、タプル、または文字列などのシーケンスをスライスするために使用できるスライスオブジェクトを返します。スライスオブジェクトは、`start`、`stop`、および `step` によって指定されたインデックスのセットを表します。

## Examples

```python
furniture = ['table', 'chair', 'rack', 'shelf']

print(furniture[0:4])
print(furniture[1:3])
print(furniture[0:-1])
print(furniture[:2])
print(furniture[1:])
print(furniture[:])
```

```output
['table', 'chair', 'rack', 'shelf']
['chair', 'rack']
['table', 'chair', 'rack']
['table', 'chair']
['chair', 'rack', 'shelf']
['table', 'chair', 'rack', 'shelf']
```

リスト全体をスライスすると、コピーが実行されます。

```python
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]
print(spam2)

spam.append('dog')
print(spam)
print(spam2)
```

```output
['cat', 'bat', 'rat', 'elephant']
['cat', 'bat', 'rat', 'elephant', 'dog']
['cat', 'bat', 'rat', 'elephant']
```

## Relevant links

- [Cheat Sheet: リストとタプル](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: 文字列の操作](/cheatsheet/manipulating-strings)
- [Cheat Sheet: 内包表記](/cheatsheet/comprehensions)
- [Module: itertools (islice)](/modules/itertools-module)
- [range()](/builtin/range)
- [len()](/builtin/len)
- [reversed()](/builtin/reversed)
- [sorted()](/builtin/sorted)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [map()](/builtin/map)
- [filter()](/builtin/filter)

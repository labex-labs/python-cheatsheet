---
title: 'Python 組み込み関数 str() - Python チートシート'
description: 'オブジェクトの文字列バージョンを返します。オブジェクトが指定されていない場合は、空文字列を返します。それ以外の場合、str() の動作はエンコーディングまたはエラーが指定されているかによって異なります。'
---

# Python str() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#func-str)より**
>
> オブジェクトの文字列バージョンを返します。オブジェクトが指定されていない場合、空の文字列を返します。それ以外の場合、str() の動作はエンコーディングまたは errors が指定されているかどうかに依存します。

## Introduction

Python の `str()` 関数は、オブジェクトの文字列バージョンを返すビルトイン関数です。オブジェクトが提供されない場合、空の文字列を返します。これは、他のデータ型を文字列に変換するための多用途な関数です。

## Examples

```python
# transform an integer to a string
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transform a float to string
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# return an empty string
str()
```

```output
''
```

## Relevant links

- [Cheat Sheet: 文字列の操作](/cheatsheet/manipulating-strings)
- [Cheat Sheet: 文字列のフォーマット](/cheatsheet/string-formatting)
- [Blog: Python データ型](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

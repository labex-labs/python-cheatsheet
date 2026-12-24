---
title: 'Python 組み込み関数 type() - Python チートシート'
description: '引数が 1 つの場合、オブジェクトの型を返します。戻り値は型オブジェクトであり、通常 object.__class__ によって返されるものと同じオブジェクトです。'
---

# Python の組み込み関数 type()

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#type)より**
>
> 引数が 1 つの場合、オブジェクトの型を返します。戻り値は型オブジェクトであり、通常は object.__class__ によって返されるものと同じオブジェクトです。

## Introduction

Python の `type()` 関数は、オブジェクトの型を返す組み込み関数です。これは、Python で扱っているデータ型を理解するための基本的なツールです。

## Examples

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## Relevant links

- [Python Data Types](/blog/python-data-types/)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

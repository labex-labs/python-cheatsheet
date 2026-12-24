---
title: 'Python dict() 組み込み関数 - Python チートシート'
description: '新しい辞書を作成します。dict オブジェクトは辞書クラスです。このクラスに関するドキュメントについては、dict および Mapping Types — dict を参照してください。'
---

# Python dict() 組み込み関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/stdtypes.html#dict)より**
>
> 新しい辞書を作成します。`dict` オブジェクトは辞書クラスです。

Python の `dict()` コンストラクタは、辞書を作成するための多用途な方法です。

空の辞書を作成したり、キーワード引数から、またはキーと値のペアの[イテラブル](/builtin/iter)から辞書を作成したりできます。

## 例

**空の辞書の作成：**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**キーワード引数を使用した辞書の作成：**

```python
# キーワード引数を使用
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**イテラブルから辞書を作成：**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

空の辞書の作成：

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## 関連リンク

- [`iter()`](/builtin/iter)
- [辞書 (Dictionaries)](/cheatsheet/dictionaries)
- [Python データ型](/blog/python-data-types)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

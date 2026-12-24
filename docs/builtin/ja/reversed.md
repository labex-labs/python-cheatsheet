---
title: 'Python 組み込み関数 reversed() - Python チートシート'
description: '__reversed__() メソッドを持つオブジェクト、またはシーケンスプロトコル（__len__() メソッドと整数引数で 0 から始まる__getitem__() メソッド）をサポートするオブジェクトから、逆順イテレータを返します。'
---

# Python reversed() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#reversed)より**
>
> 逆順イテレータを返します。seq は __reversed__() メソッドを持つオブジェクト、またはシーケンスプロトコル（__len__() メソッドと、0 から始まる整数引数による __getitem__() メソッド）をサポートするオブジェクトでなければなりません。

## 導入

`reversed()` 関数は逆順イテレータを返します。これは、シーケンス（[リスト](/builtin/list)、[タプル](/builtin/tuple)、または [文字列](/builtin/str)など）を逆順にループするために使用できることを意味します。元のシーケンスを変更するのではなく、末尾から先頭へ要素を生成する新しいイテレータを提供します。

### 例

逆順のリストを取得するには、イテレータをリストに変換できます。

```python
my_list = [1, 2, 3, 4, 5]
reversed_list = list(reversed(my_list))
print(reversed_list)
```

```output
[5, 4, 3, 2, 1]
```

`for` ループで直接イテレートすることもできます。

```python
for char in reversed("hello"):
    print(char)
```

```output
o
l
l
e
h
```

イテレータの動作を示す別の例を次に示します。

```python
i = reversed([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
3
2
1
```

## 関連リンク

- [チートシート：制御フロー (for ループ)](/cheatsheet/control-flow)
- [チートシート：リストとタプル](/cheatsheet/lists-and-tuples)
- [sorted()](/builtin/sorted)
- [len()](/builtin/len)
- [next()](/builtin/next)
- [list()](/builtin/list)
- [iter()](/builtin/iter)

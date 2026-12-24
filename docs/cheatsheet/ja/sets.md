---
title: 'Python セット - Python チートシート'
description: 'Python には、データを整理するための組み込みデータ型がいくつか用意されています。これらの構造には、リスト、辞書、タプル、セットが含まれます。'
labUrl: 'https://labex.io/ja/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Python セット

Python には、データを整理するためのいくつかの組み込みデータ型が用意されています。これらの構造には、リスト、辞書、タプル、そして **セット** が含まれます。

> **Python 3 の [ドキュメント](https://docs.python.org/3/tutorial/datastructures.html#sets) より**
>
> セットは、重複する要素のない順序付けられていないコレクションです。基本的な用途には、メンバーシップのテストや重複エントリの削除があります。

## セットの初期化

セットを作成するには、波括弧 `{}` を使用する方法と、組み込み関数 `set()` を使用する方法の 2 つがあります。

> **空のセット**
>
> セットを作成する際は、空の波括弧 `{}` を使用しないように注意してください。そうしないと、代わりに空の辞書になってしまいます。

```python
# 波括弧または set() 関数を使用してセットを作成
s = {1, 2, 3}  # 波括弧を使用
s = set([1, 2, 3])  # set() コンストラクタを使用

# 警告：空の {} はセットではなく辞書を作成します
s = {}  # これはセットではなく辞書を作成します
type(s)  # <class 'dict'> を返します
```

```output
<class 'dict'>
```

## 一意な要素の順序付けられていないコレクション

セットは重複する値を自動的に削除します。

```python
# セットは重複を自動的に削除します
s = {1, 2, 3, 2, 3, 4}  # 重複は削除されます
s  # {1, 2, 3, 4} を返します
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
重複する値を持つセットを作成するとどうなりますか？

- [x] 重複は自動的に削除されます
- [ ] エラーが発生します
- [ ] セットはすべての重複を保持します
- [ ] 最初の出現のみが保持されます

セットは重複する値を自動的に削除します。セットは、重複する要素のない順序付けられていないコレクションです。
:::

そして、順序付けられていないデータ型であるため、インデックス指定はできません。

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add と update

`add()` メソッドを使用して、セットに単一の要素を追加できます。

```python
# add() メソッド：セットに単一の要素を追加します
s = {1, 2, 3}
s.add(4)  # 要素 4 を追加
s
```

```output
{1, 2, 3, 4}
```

そして `update()` を使用すると、複数の要素を追加できます。

```python
# update() メソッド：イテラブルから複数の要素を追加します
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # 複数の要素を追加します (重複は無視されます)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove と discard

どちらのメソッドもセットから要素を削除しますが、`remove()` は値が存在しない場合に `key error` を発生させます。

```python
# remove() メソッド：要素を削除します。見つからない場合は KeyError を発生させます
s = {1, 2, 3}
s.remove(3)  # 要素 3 を削除
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` はエラーを発生させません。

```python
# discard() メソッド：要素を削除します。見つからなくてもエラーは発生しません
s = {1, 2, 3}
s.discard(3)  # 要素 3 を削除します (安全、欠落してもエラーなし)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
セットの `remove()` メソッドと `discard()` メソッドの違いは何ですか？

- [ ] `remove()` は 1 つの要素を削除し、`discard()` はすべてを削除します
- [ ] 違いはありません
- [x] `remove()` は要素が存在しない場合にエラーを発生させますが、`discard()` は発生させません
- [ ] `remove()` の方が高速です

どちらのメソッドもセットから要素を削除しますが、`remove()` は要素が存在しない場合に `KeyError` を発生させるのに対し、`discard()` は要素が欠落していても何もしません。
:::

## set union

`union()` または `|` は、提供されたセットのすべての要素を含む新しいセットを作成します。

```python
# union(): 複数のセットからすべての要素を結合します (重複なし)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # または 's1 | s2' - {1, 2, 3, 4, 5} を返します
```

```output
{1, 2, 3, 4, 5}
```

## set intersection

`intersection()` または `&` は、すべてのセットに共通する要素のみを含むセットを返します。

```python
# intersection(): すべてのセットに共通する要素を返します
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # または 's1 & s2 & s3' - {3} を返します
```

```output
{3}
```

:::quiz cheatsheet-sets-3
セットに対して `intersection()` は何を返しますか？

- [ ] すべてのセットからのすべての要素
- [x] すべてのセットに共通する要素のみ
- [ ] 最初のセットには存在するが、他のセットには存在しない要素
- [ ] いずれかのセットには存在するが、両方には存在しない要素

`intersection()` メソッドは、比較されているすべてのセットに存在する要素のみを含むセットを返します。
:::

## set difference

`difference()` または `-` は、最初のセット（呼び出し元のセット）に固有の要素のみを返します。

```python
# difference(): 最初のセットには存在するが、他のセットには存在しない要素を返します
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # または 's1 - s2' - {1} を返します
```

```output
{1}
```

```python
s2.difference(s1) # または 's2 - s1'
```

```output
{4}
```

## set symmetric_difference

`symmetric_difference()` または `^` は、両者に共通しないすべての要素を返します。

```python
# symmetric_difference(): いずれかのセットには存在するが、両方には存在しない要素を返します
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # または 's1 ^ s2' - {1, 4} を返します
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
2 つのセットに対して `symmetric_difference()` は何を返しますか？

- [ ] 両方のセットからのすべての要素
- [ ] 両方のセットに共通する要素のみ
- [ ] 最初のセットには存在するが、2 番目のセットには存在しない要素
- [x] いずれかのセットには存在するが、両方のセットには存在しない要素

`symmetric_difference()` メソッドは、いずれかのセットには存在するが、両方のセットには存在しない要素を含むセットを返します。
:::

## 要素の有無を繰り返し調べる

検索用の集合を一度だけ作ります。元のリストを絞り込むと順序と重複が保たれます。

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## 関連リンク

- [データ型](/cheatsheet/basics#データ型)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)

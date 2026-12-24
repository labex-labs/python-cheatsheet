---
title: 'Python set() 組み込み関数 - Python チートシート'
description: 'イテラブルから要素を取得した新しいセットオブジェクトを返します。set は組み込みクラスです。このクラスに関するドキュメントについては、set および Set 型 — set, frozenset を参照してください。'
---

# Python set() ビルトイン関数のチートシート

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#set)より**
>
> 新しい set オブジェクトを返します。オプションで、イテラブルから要素を取得できます。set はビルトインクラスです。このクラスに関するドキュメントについては、[set](/cheatsheet/sets) および Set Types — set, frozenset を参照してください。

## 導入

`set()` コンストラクタは新しいセットを作成します。セットは一意な要素の順序付けられていないコレクションです。空のセットを作成することも、イテラブルからセットを作成することもできます。

### 例

**空のセットを作成する：**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**リストからセットを作成する（重複は削除される）:**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## 関連リンク

- [チートシート：セット](/cheatsheet/sets)
- [チートシート：内包表記](/cheatsheet/comprehensions)
- [ブログ：Python セット - 何を、なぜ、どのように](/blog/python-sets-what-why-how)
- [ブログ：Python データ型](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

---
title: 'Python 組み込み関数 frozenset() - Python チートシート'
description: 'イテラブルから要素を取得した新しい frozenset オブジェクトを返します。frozenset は組み込みクラスです。このクラスに関するドキュメントは frozenset と Set 型 — set, frozenset を参照してください。'
---

# Python frozenset() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#frozenset)より**
>
> 新しい frozenset オブジェクトを返します。イテラブルから要素を取得することもできます。[frozenset](/builtin/frozenset) はビルトインクラスです。このクラスに関するドキュメントについては、[frozenset](/builtin/frozenset) および Set Types — [set](/builtin/set), [frozenset](/builtin/frozenset) を参照してください。

## Introduction

Python の `frozenset()` 関数は、イテラブルから不変でハッシュ可能なセットを作成するためのビルトイン関数です。通常の `set` とは異なり、`frozenset` は作成後に変更できず、要素の追加や削除はできません。この不変性により、辞書のキーとして、または別のセットの要素として使用するのに適しています。

## Examples

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Relevant links

- [`set()`](/builtin/set)
- [Sets](/cheatsheet/sets)
- [Python Sets: What, Why, and How](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

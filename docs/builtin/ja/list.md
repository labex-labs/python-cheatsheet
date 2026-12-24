---
title: 'Python 組み込み関数 list() - Python チートシート'
description: 'list は関数ではなく、リストとシーケンス型 — list、tuple、range で文書化されているように、ミュータブルなシーケンス型です。'
---

# Python list() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#list)より**
>
> list は関数ではなく、実際にはミュータブルなシーケンス型です。これは、Lists and Sequence Types — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range) で文書化されています。

## Introduction

Python において、`list` は関数ではなく、ビルトインのミュータブルなシーケンス型です。これは、アイテムの順序付けられたコレクションを保持でき、その内容を変更できるデータ構造であることを意味します。リストは角括弧 `[]` または `list()` コンストラクタを使用して作成できます。

## Examples

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Relevant links

- [Cheat Sheet: リストとタプル](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: 内包表記](/cheatsheet/comprehensions)
- [Blog: Python 内包表記 ステップバイステップ](/blog/python-comprehensions-step-by-step)
- [Blog: Python データ型](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

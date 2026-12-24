---
title: 'Python 組み込み関数 hex() - Python チートシート'
description: '整数を「0x」プレフィックス付きの小文字の 16 進数文字列に変換します。x が Python の int オブジェクトでない場合、整数を返す__index__() メソッドを定義する必要があります。'
---

# Python の組み込み関数 hex()

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#hex)より**
>
> 整数を小文字の 16 進数文字列に変換し、接頭辞 "0x" を付けます。x が Python の int オブジェクトでない場合、整数を返す__index__() メソッドを定義している必要があります。

## Introduction

Python の`hex()`関数は、整数を対応する 16 進数表現に変換する組み込み関数です。結果の文字列には、それが 16 進数値であることを示すために "0x" が接頭辞として付きます。この関数は、メモリのアドレスや色のコードを扱う場合など、低レベルプログラミングで一般的な 16 進数を扱う必要がある場合に役立ちます。

## Examples

```python
hex(1)
hex(10)
hex(100)
hex(1000)
```

```output
'0x1'
'0xa'
'0x64'
'0x3e8'
```

## Relevant links

- [bin()](/builtin/bin)
- [int()](/builtin/int)
- [oct()](/builtin/oct)
- [文字列のフォーマット](/cheatsheet/string-formatting)
- [Python のデータ型](/blog/python-data-types)
- [format()](/builtin/format)

---
title: 'Python 組み込み関数 ascii() - Python チートシート'
description: "repr() と同様に、オブジェクトの印刷可能な表現を含む文字列を返しますが、repr() によって返された文字列内の非 ASCII 文字を\\x、\\u、または\\Uエスケープシーケンスを使用してエスケープします。"
---

# Python ascii() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#ascii)より**
>
> `repr()`と同様に、オブジェクトの印刷可能な表現を含む文字列を返しますが、`repr()`が返す文字列内の非 ASCII 文字を`\x`、`\u`、または`\U`エスケープシーケンスを使用してエスケープします。

## Introduction

Python の`ascii()`関数はビルトイン関数であり、`repr()`と似ていますが、非 ASCII 文字を`\x`、`\u`、または`\U`エスケープシーケンスでエスケープする、オブジェクトの印刷可能な表現を含む文字列を返します。これは、文字列が ASCII のみの環境で使用されることを保証する場合に役立ちます。

## Examples

```python
# ASCII 文字の場合、repr() と同じです
ascii('A')

# 非 ASCII 文字の場合、エスケープされます
ascii('ë')

# 比較のために、repr() はエスケープしません
repr('ë')

# イテラブルに対しても機能します
ascii(['A', 'ë'])
```

```output
'A'
'\\xeb'
'ë'
['A', '\\xeb']
```

## Relevant links

- [チートシート：文字列の操作](/cheatsheet/manipulating-strings)
- [ブログ：Python のデータ型](/blog/python-data-types)
- [repr()](/builtin/repr)
- [str()](/builtin/str)
- [bytes()](/builtin/bytes)
- [chr()](/builtin/chr)
- [ord()](/builtin/ord)

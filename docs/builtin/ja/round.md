---
title: 'Python 組み込み関数 round() - Python チートシート'
description: '小数点以下 ndigits の精度に丸められた数値を返します。ndigits が省略されるか None の場合、入力値に最も近い整数を返します。'
---

# Python round() 組み込み関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#round)より**
>
> 小数点以下 ndigits の精度に数値を丸めます。ndigits が省略されるか None の場合、入力値に最も近い整数を返します。

## Introduction

`round()` 関数は、数値を指定された小数点以下の桁数に丸めます。小数点以下の桁数が指定されていない場合は、最も近い整数に丸められます。

`round()` は、.5 で終わる数値に対して「偶数への丸め（round half to even）」を使用することに注意してください。これは、最も近い偶数の整数に丸められることを意味します。

### Examples

```python
# 最も近い整数への丸め
print(round(3.14))
print(round(3.8))

# 指定された小数点以下の桁数への丸め
print(round(3.14159, 2))

# 「偶数への丸め」
print(round(2.5))
print(round(3.5))
```

```output
3
4
3.14
2
4
```

## Relevant links

- [ブログ：Python データ型](/blog/python-data-types)
- [チートシート：文字列のフォーマット](/cheatsheet/string-formatting)
- [format()](/builtin/format)
- [abs()](/builtin/abs)
- [float()](/builtin/float)
- [int()](/builtin/int)

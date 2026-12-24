---
title: 'Python 組み込み関数 memoryview() - Python チートシート'
description: '指定された引数から「メモリアレイ（memory view）」オブジェクトを作成します。詳細についてはメモリアレイを参照してください。'
---

# Python 組み込み関数 memoryview()

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#memoryview)より**
>
> 指定された引数から「メモリアレイ」オブジェクトを作成します。詳細については、メモリアレイを参照してください。

## 導入

`memoryview()`関数は、指定された引数からメモリアレイオブジェクトを作成します。メモリアレイを使用すると、`[bytes](/builtin/bytes)`オブジェクトや`[bytearray](/builtin/bytearray)`オブジェクトなどの別のオブジェクトのメモリに、コピーを作成せずにアクセスできます。これはメモリの複製を避けるため、大きなデータに対して非常に効率的です。

### 例

`memoryview()`の使用方法は次のとおりです。

```python
# bytearray を作成
data = bytearray(b'hello world')

# データのメモリアレイを作成
view = memoryview(data)

# ビューを介してデータにアクセス
print(view[0])  # 'h'の ASCII 値
print(view[6:11])  # メモリのスライス
print(view[6:11].tobytes())

# ビューを介して基になるデータを変更することもできます
view[0] = 72  # 'H'の ASCII 値
print(data)
```

```output
104
<memory at 0x...>
b'world'
bytearray(b'Hello world')
```

## 関連リンク

- [ブログ：Python データ型](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [bytearray()](/builtin/bytearray)

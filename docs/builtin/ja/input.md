---
title: 'Python 組み込み関数 input() - Python チートシート'
description: 'プロンプト引数が存在する場合、末尾の改行なしで標準出力に書き込まれます。その後、入力から 1 行を読み取り、文字列に変換し（末尾の改行を削除）、それを返します。EOF が読み込まれると、EOFError が送出されます。'
---

# Python input() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#input)より**
>
> プロンプト引数が存在する場合、それは末尾の改行なしで標準出力に書き込まれます。次に、関数は入力から一行を読み取り、それを文字列に変換し（末尾の改行を削除）、それを返します。EOF が読み込まれると、EOFError が発生します。

## 導入

Python の `input()` 関数は、ユーザーのキーボードから一行のテキストを読み取ることを可能にするビルトイン関数です。これは、プログラムの実行を一時停止し、ユーザーからの入力を待つため、対話型アプリケーションを作成するための不可欠なツールです。この関数は、ユーザーに入力を促すためのプロンプトを表示することもできます。

## 例

この関数は、ユーザーからの入力を受け取り、それを文字列に変換します。

```python
# 名前を尋ねる
print('What is your name?')
my_name = input()
print('Hi, {}'.format(my_name))
```

```output
What is your name?
Martha
Hi, Martha
```

`input()` は `print()` を使用せずにデフォルトメッセージを設定することもできます。

```python
# デフォルトメッセージ
my_name = input('What is your name? ')
print('Hi, {}'.format(my_name))
```

```output
What is your name? Martha
Hi, Martha
```

## 関連リンク

- [print()](/builtin/print)
- [str()](/builtin/str)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [文字列のフォーマット](/cheatsheet/string-formatting)
- [文字列の操作](/cheatsheet/manipulating-strings)

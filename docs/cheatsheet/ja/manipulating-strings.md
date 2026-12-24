---
title: '文字列操作 - Python チートシート'
description: "エスケープ文字は、バックスラッシュ（\\）の後に挿入したい文字を入力することで作成されます。"
labUrl: 'https://labex.io/ja/labs/python-python-string-manipulation-633668?course=python-cheatsheet'
---

# 文字列の操作

## エスケープ文字

エスケープ文字は、バックスラッシュ `\` の後に挿入したい文字を入力することで作成されます。

| エスケープ文字 | 表示されるもの     |
| :------------- | :----------------- |
| `\'`           | シングルクォート   |
| `\"`           | ダブルクォート     |
| `\t`           | タブ               |
| `\n`           | 改行               |
| `\\`           | バックスラッシュ   |
| `\b`           | バックスペース     |
| `\ooo`         | 8 進数値           |
| `\r`           | キャリッジリターン |

```python
# エスケープ文字：バックスラッシュを使用して特殊文字を挿入します
# \n = 改行，\' = シングルクォート
print("Hello there!\nHow are you?\nI\'m doing fine.")
```

```output
Hello there!
How are you?
I'm doing fine.
```

## Raw 文字列 (生文字列)

Raw 文字列は、すべてエスケープ文字を完全に無視し、文字列内に現れるバックスラッシュをそのまま出力します。

```python
# Raw 文字列 (r プレフィックス): バックスラッシュをリテラル文字として扱います
print(r"Hello there!\nHow are you?\nI\'m doing fine.")  # \n がリテラルとして出力されます
```

```output
Hello there!\nHow are you?\nI\'m doing fine.
```

Raw 文字列は、主に [正規表現](/cheatsheet/regular-expressions) の定義に使用されます。

:::quiz cheatsheet-manipulating-strings-1
Python で`r`をプレフィックスとする Raw 文字列は何をしますか？

- [ ] すべての文字を大文字に変換する
- [x] バックスラッシュをリテラル文字として扱い、エスケープシーケンスを無視する
- [ ] すべての空白を削除する
- [ ] 文字列を反転させる

Raw 文字列（`r`をプレフィックスとする）は、バックスラッシュをリテラル文字として扱うため、`\n`のようなエスケープシーケンスは解釈されません。
:::

## 複数行文字列

```python
print(
"""Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob"""
)
```

```output
Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob
```

## 文字列のインデックス指定とスライス

    H   e   l   l   o       w   o   r   l   d    !
    0   1   2   3   4   5   6   7   8   9   10   11

### インデックス指定

```python
# 文字列のインデックス指定：位置 (0 から始まる) で文字にアクセスします
spam = 'Hello world!'

spam[0]  # 最初の文字を返します：'H'
```

```output
'H'
```

```python
spam[4]
```

```output
'o'
```

```python
spam[-1]
```

```output
'!'
```

### スライス

```python
# 文字列のスライス：[開始：終了] 構文を使用して部分文字列を抽出します
spam = 'Hello world!'

spam[0:5]  # インデックス 0 から 4 までの文字を返します：'Hello'
```

```output
'Hello'
```

```python
spam[:5]
```

```output
'Hello'
```

```python
spam[6:]
```

```output
'world!'
```

```python
spam[6:-1]
```

```output
'world'
```

```python
spam[:-1]
```

```output
'Hello world'
```

```python
spam[::-1]
```

```output
'!dlrow olleH'
```

:::quiz cheatsheet-manipulating-strings-2
`spam[::-1]`は文字列に対して何を行いますか？

- [ ] 最初の文字を返します
- [ ] 最後の文字を返します
- [x] 文字列を反転させます
- [ ] すべての文字を削除します

スライス `[::-1]` は、すべての文字を逆方向にステップすることで文字列を反転させます。ステップ値 `-1` は「逆行する」ことを意味します。
:::

```python
fizz = spam[0:5]
fizz
```

```output
'Hello'
```

## in および not in 演算子

```python
'Hello' in 'Hello World'
```

```output
True
```

```python
'Hello' in 'Hello'
```

```output
True
```

```python
'HELLO' in 'Hello World'
```

```output
False
```

```python
'' in 'spam'
```

```output
True
```

```python
'cats' not in 'cats and dogs'
```

```output
False
```

## upper(), lower() および title()

文字列を大文字、小文字、タイトルケースに変換します：

```python
greet = 'Hello world!'
greet.upper()
```

```output
'HELLO WORLD!'
```

```python
greet.lower()
```

```output
'hello world!'
```

```python
greet.title()
```

```output
'Hello World!'
```

## isupper() および islower() メソッド

文字列が大文字または小文字であるかどうかを評価した後、`True` または `False` を返します：

```python
spam = 'Hello world!'
spam.islower()
```

```output
False
```

```python
spam.isupper()
```

```output
False
```

```python
'HELLO'.isupper()
```

```output
True
```

```python
'abc12345'.islower()
```

```output
True
```

```python
'12345'.islower()
```

```output
False
```

```python
'12345'.isupper()
```

```output
False
```

## isX 文字列メソッド

| メソッド    | 説明                                                                                                           |
| :---------- | :------------------------------------------------------------------------------------------------------------- |
| isalpha()   | 文字列が文字のみで構成されている場合に `True` を返します。                                                     |
| isalnum()   | 文字列が文字と数字のみで構成されている場合に `True` を返します。                                               |
| isdecimal() | 文字列が数字のみで構成されている場合に `True` を返します。                                                     |
| isspace()   | 文字列がスペース、タブ、改行のみで構成されている場合に `True` を返します。                                     |
| istitle()   | 文字列が、大文字で始まり、それに続く文字がすべて小文字である単語のみで構成されている場合に `True` を返します。 |

## startswith() および endswith()

```python
'Hello world!'.startswith('Hello')
```

```output
True
```

```python
'Hello world!'.endswith('world!')
```

```output
True
```

```python
'abc123'.startswith('abcdef')
```

```output
False
```

```python
'abc123'.endswith('12')
```

```output
False
```

```python
'Hello world!'.startswith('Hello world!')
```

```output
True
```

```python
'Hello world!'.endswith('Hello world!')
```

```output
True
```

:::quiz cheatsheet-manipulating-strings-3
`startswith()`は何を返しますか？

- [x] 文字列が指定された部分文字列で始まる場合は`True`、そうでない場合は`False`
- [ ] 一致する部分文字列
- [ ] 部分文字列が始まるインデックス
- [ ] プレフィックスのない新しい文字列

`startswith()`メソッドはブール値を返します：文字列が指定された部分文字列で始まる場合は`True`、そうでない場合は`False`です。
:::

## join() および split()

### join()

`join()` メソッドは、[リスト](/cheatsheet/lists-and-tuples)、[辞書](/cheatsheet/dictionaries)、[タプル](/cheatsheet/lists-and-tuples#tuple)、または [セット](/cheatsheet/sets) などのイテラブル内のすべての要素を取得し、それらを文字列に結合します。区切り文字を指定することもできます。

```python
''.join(['My', 'name', 'is', 'Simon'])
```

```output
'MynameisSimon'
```

```python
', '.join(['cats', 'rats', 'bats'])
```

```output
'cats, rats, bats'
```

```python
' '.join(['My', 'name', 'is', 'Simon'])
```

```output
'My name is Simon'
```

```python
'ABC'.join(['My', 'name', 'is', 'Simon'])
```

```output
'MyABCnameABCisABCSimon'
```

### split()

`split()` メソッドは `string` を `list` に分割します。デフォルトでは空白文字を使用して要素を区切りますが、別の文字を選択して指定することもできます。

```python
'My name is Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'MyABCnameABCisABCSimon'.split('ABC')
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'My name is Simon'.split('m')
```

```output
['My na', 'e is Si', 'on']
```

```python
' My  name is  Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
' My  name is  Simon'.split(' ')
```

```output
['', 'My', '', 'name', 'is', '', 'Simon']
```

:::quiz cheatsheet-manipulating-strings-4
文字列に対して`split()`を呼び出すと、何が返されますか？

- [ ] 文字列
- [x] 文字列のリスト
- [ ] 文字列のタプル
- [ ] 辞書

`split()`メソッドは、文字列を部分文字列のリストに分割します。デフォルトでは空白文字で分割しますが、別の区切り文字を指定できます。
:::

## rjust(), ljust() および center() によるテキストの配置調整

```python
'Hello'.rjust(10)
```

```output
'     Hello'
```

```python
'Hello'.rjust(20)
```

```output
'               Hello'
```

```python
'Hello World'.rjust(20)
```

```output
'         Hello World'
```

```python
'Hello'.ljust(10)
```

```output
'Hello     '
```

```python
'Hello'.center(20)
```

```output
'       Hello       '
```

`rjust()` および `ljust()` のオプションの 2 番目の引数は、スペース文字以外の埋め文字を指定します：

```python
'Hello'.rjust(20, '*')
```

```output
'***************Hello'
```

```python
'Hello'.ljust(20, '-')
```

```output
'Hello---------------'
```

```python
'Hello'.center(20, '=')
```

```output
'=======Hello========'
```

## strip(), rstrip(), および lstrip() による空白文字の削除

```python
spam = '    Hello World     '
spam.strip()
```

```output
'Hello World'
```

```python
spam.lstrip()
```

```output
'Hello World     '
```

```python
spam.rstrip()
```

```output
'    Hello World'
```

```python
spam = 'SpamSpamBaconSpamEggsSpamSpam'
spam.strip('ampS')
```

```output
'BaconSpamEggs'
```

## Count メソッド

適用された文字列内の指定された文字または部分文字列の出現回数をカウントします。オプションで開始インデックスと終了インデックスを指定できます。

```python
sentence = 'one sheep two sheep three sheep four'
sentence.count('sheep')
```

```output
3
```

```python
sentence.count('e')
```

```output
9
```

```python
# 文字列の先頭から 6 文字以降の e の数を返します
sentence.count('e', 6)
```

```output
8
```

```python
sentence.count('e', 7)
```

```output
7
```

## Replace メソッド

指定された部分文字列のすべての出現を別の部分文字列に置き換えます。オプションで 3 番目の引数を使用して置換回数を制限できます。新しい文字列を返します。

```python
text = "Hello, world!"
text.replace("world", "planet")
```

```output
'Hello, planet!'
```

```python
fruits = "apple, banana, cherry, apple"
fruits.replace("apple", "orange", 1)
```

```output
'orange, banana, cherry, apple'
```

```python
sentence = "I like apples, Apples are my favorite fruit"
sentence.replace("apples", "oranges")
```

```output
'I like oranges, Apples are my favorite fruit'
```

:::quiz cheatsheet-manipulating-strings-5
`replace()`メソッドは何を返しますか？

- [ ] 元の文字列を変更する
- [ ] `None`を返す
- [x] 置換が行われた新しい文字列を返す
- [ ] 置換された文字列のリストを返す

`replace()`メソッドは、古い部分文字列のすべての出現が新しい部分文字列に置き換えられた新しい文字列を返します。元の文字列は変更されません。
:::

## 関連リンク

- [format()](/builtin/format)
- [len()](/builtin/len)
- [str()](/builtin/str)
- [repr()](/builtin/repr)
- [input()](/builtin/input)
- [文字列のフォーマット](/cheatsheet/string-formatting)
- [正規表現](/cheatsheet/regular-expressions)

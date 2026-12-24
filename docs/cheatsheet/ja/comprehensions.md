---
title: 'Python 内包表記 - Python チートシート'
description: 'リスト内包表記はリストを簡潔に作成する方法を提供します'
labUrl: 'https://labex.io/ja/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Python 内包表記

リスト内包表記は、他のリストからリストを作成できる特殊な構文であり、数値や 1 つまたは 2 つのネストされた for ループを扱う場合に非常に役立ちます。

> **Python 3 の[チュートリアル](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)より**
>
> リスト内包表記は、リストを作成するための簡潔な方法を提供します。[...] または、特定の条件を満たすそれらの要素のサブシーケンスを作成します。

## ループをリスト内包表記に書き換える

`for` 節はループの順に読みます。各行で変換前に値を絞り込みます。末尾の `if` は要素を絞り込み、先頭の `if ... else` は値を選びます。

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

合計だけが必要なら、`sum` にジェネレータを渡すと中間リストを省けます。

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## リスト内包表記

既存のコレクションから新しいリストを作成する方法を For ループで示します。

```python
# 従来の方式：for ループを使用してリストを作成
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

そして、リスト内包表記で同じことを行う方法は次のとおりです。

```python
# リスト内包表記：新しいリストを作成するための簡潔な方法
# 構文：[expression for item in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # すべての名前でリストを作成
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
リスト内包表記の基本的な構文は何ですか？

- [x] `[expression for item in iterable]`
- [ ] `(expression for item in iterable)`
- [ ] `{expression for item in iterable}`
- [ ] `expression for item in iterable`

リスト内包表記は角括弧 `[]` を使用し、構文は `[expression for item in iterable]` です。これにより、各アイテムに式を適用して新しいリストが作成されます。
:::

数値でも同じことができます。

```python
# ネストされたリスト内包表記：2 つの範囲からタプルを作成
# ネストされた for ループと同等
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## 条件の追加

`new_list` に 'C' で始まる名前のみを含めたい場合、for ループでは次のように行います。

```python
# 従来の方式：if 条件でフィルタリング
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # 'C'で始まる名前をフィルタリング
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

リスト内包表記では、`if` ステートメントを最後に追加します。

```python
# 条件付きリスト内包表記：アイテムのフィルタリング
# 構文：[expression for item in iterable if condition]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
リスト内包表記で`if`条件はどこに配置されますか？

- [ ] `for`キーワードの前
- [x] `for`句の後
- [ ] 式の中
- [ ] 角括弧の前

リスト内包表記では、`if`条件は`for`句の後に来ます：`[expression for item in iterable if condition]`。これにより、条件に基づいてアイテムがフィルタリングされます。
:::

リスト内包表記で `if-else` ステートメントを使用するには：

```python
# if-else 付きリスト内包表記：条件付き式
# 構文：[expression_if_true if condition else expression_if_false for item in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # 偶数を 2 倍にする
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **セット内包表記と辞書内包表記**
>
> `list`内包表記の基本は、**set**（集合）と**dictionary**（辞書）にも適用されます。

## セット内包表記

```python
# セット内包表記：内包表記の構文を使用してセットを作成
# 構文：{expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # すべての文字列を大文字に変換
```

```output
{"ABC", "DEF"}
```

## 辞書内包表記

```python
# 辞書内包表記：キーと値を入れ替える
# 構文：{key_expression: value_expression for item in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # キーと値を逆にする
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
辞書内包表記に使用される構文は何ですか？

- [ ] `[key: value for item in iterable]`
- [ ] `(key: value for item in iterable)`
- [x] `{key_expression: value_expression for item in iterable}`
- [ ] `{key, value for item in iterable}`

辞書内包表記は波括弧 `{}` を使用し、構文は `{key_expression: value_expression for item in iterable}` です。これはリスト内包表記に似ていますが、キーと値のペアを使用します。
:::

辞書からリスト内包表記を生成できます。

```python
# 辞書からのリスト内包表記：フォーマットされた文字列を作成
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # "KEY:value"としてフォーマット
```

```output
['NAME:Pooka', 'AGE:5']
```

## 関連リンク

- [Python リストとタプル](/cheatsheet/lists-and-tuples)
- [Python セット](/cheatsheet/sets)
- [Python 辞書](/cheatsheet/dictionaries)
- [データ型](/cheatsheet/basics#データ型)

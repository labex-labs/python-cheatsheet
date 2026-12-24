---
title: 'Python 組み込み関数 locals() - Python チートシート'
description: '現在のローカルシンボルテーブルを更新し、辞書を返します。locals() は関数ブロック内で呼び出された場合、自由変数を返しますが、クラスブロック内では返しません。モジュールレベルでは、locals() と globals() は同じ辞書です。'
---

# Python locals() 組み込み関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#locals)より**
>
> 現在のローカルシンボルテーブルを表す辞書を更新して返します。locals() は関数ブロックで呼び出された場合、クラスブロックではない場合に自由変数を返します。モジュールレベルでは、locals() と [globals()](/builtin/globals) は同じ辞書であることに注意してください。

## Introduction

`locals()` 関数は、現在のローカルシンボルテーブルを表す辞書を返します。これには、現在のスコープ内のすべてのローカル変数、引数、その他のオブジェクトが含まれます。

ローカル名前空間を検査するための便利なツールです。

### Example

```python
def my_function(arg1, arg2):
    local_var = "I am local"
    print(locals())

my_function("hello", "world")
```

```output
{'arg1': 'hello', 'arg2': 'world', 'local_var': 'I am local'}
```

## Relevant links

- [チートシート：デバッグ](/cheatsheet/debugging)
- [チートシート：関数](/cheatsheet/functions)
- [チートシート：辞書](/cheatsheet/dictionaries)
- [globals()](/builtin/globals)
- [dir()](/builtin/dir)

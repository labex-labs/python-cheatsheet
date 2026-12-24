---
title: 'Python の Args と Kwargs - Python チートシート'
description: 'args と kwargs は難しそうに見えますが、実際は理解が難しくなく、関数に柔軟性と可読性を与える力を持っています'
labUrl: 'https://labex.io/ja/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Python Args と Kwargs

> **[Python args and kwargs Made Easy](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` と `**kwargs` は恐ろしく見えるかもしれませんが、実際には理解するのはそれほど難しくなく、関数に多くの柔軟性を与える力を持っています。

より深く理解するには、記事 [Python \*args と \*\*kwargs を簡単に理解する](/blog/python-easy-args-kwargs) をお読みください。

## Args と Kwargs

`*args` と `**kwargs` を使用すると、関数を呼び出す際に、未定義の数の引数とキーワード引数を渡すことができます。

```python
# 任意の数の位置引数とキーワード引数を受け入れる関数を定義
def some_function(*args, **kwargs):
    pass

# 任意の数の位置引数で呼び出す
some_function(arg1, arg2, arg3)

# 任意の数のキーワード引数で呼び出す
some_function(key1=arg1, key2=arg2, key3=arg3)

# 位置引数とキーワード引数の両方で呼び出す
some_function(arg, key1=arg1)

# または、引数なしで呼び出す
some_function()
```

> **Python の慣習**
>
> `*args` と `**kwargs` という単語は慣習です。インタープリタによって強制されるものではありませんが、Python コミュニティでは良い習慣と見なされています。

## args

引数は `args` 変数を通じてアクセスできます。

```python
# *args は位置引数をタプルに収集します
def some_function(*args):
    print(f'Arguments passed: {args} as {type(args)}')

# 複数の引数を渡す - それらは args タプルに収集されます
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passed: ('arg1', 'arg2', 'arg3') as <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
`*args` は引数をどのデータ型に収集しますか？

- [ ] リスト
- [x] タプル
- [ ] 辞書
- [ ] セット

`*args` パラメータは、位置引数をタプルに収集します。これにより、関数は任意の数の位置引数を受け入れることができます。
:::

## kwargs

キーワードは `kwargs` 変数を通じてアクセスできます。

```python
# **kwargs はキーワード引数を辞書に収集します
def some_function(**kwargs):
    print(f'keywords: {kwargs} as {type(kwargs)}')

# キーワード引数を渡す - それらは kwargs 辞書に収集されます
some_function(key1='arg1', key2='arg2')
```

```output
keywords: {'key1': 'arg1', 'key2': 'arg2'} as <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
`**kwargs` は引数をどのデータ型に収集しますか？

- [ ] リスト
- [ ] タプル
- [x] 辞書
- [ ] セット

`**kwargs` パラメータは、キーワード引数を辞書に収集します。これにより、関数は任意の数のキーワード引数を受け入れることができます。
:::

## 関連リンク

- [関数](/cheatsheet/functions)
- [リストとタプル](/cheatsheet/lists-and-tuples)
- [Python 辞書](/cheatsheet/dictionaries)
- [Python \*args と \*\*kwargs を簡単に理解する](/blog/python-easy-args-kwargs)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

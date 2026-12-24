---
title: 'Python 組み込み関数 repr() - Python チートシート'
description: 'オブジェクトの印刷可能な表現を含む文字列を返します。多くの型では、この関数は eval() に渡されたときに同じ値を持つオブジェクトを生成する文字列を返そうとします。そうでない場合は、オブジェクトの型名と、オブジェクト名やアドレスなどの追加情報を含む角括弧で囲まれた文字列が返されます。クラスは、__repr__() メソッドを定義することで、インスタンスに対してこの関数が返すものを制御できます。'
---

# Python repr() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#repr)より**
>
> オブジェクトの印字可能な表現を含む文字列を返します。多くの型について、この関数は `eval()` に渡されたときに同じ値を持つオブジェクトを生成するような文字列を返そうとします。そうでない場合、表現はオブジェクトの型名と、多くの場合オブジェクトの名前とアドレスを含む追加情報を含む山括弧で囲まれた文字列になります。クラスは、`__repr__()` メソッドを定義することで、そのインスタンスに対してこの関数が返すものを制御できます。

## 導入

`repr()` 関数は、オブジェクトの印字可能な表現を含む文字列を返します。`repr()` の目的は曖昧さがないことです。多くの型について、`repr()` は [eval()](/builtin/eval) によって実行されて同一のオブジェクトを作成できる文字列を返します。

これは、人間が読めることを意図している [str()](/builtin/str) とは異なります。

### 例

```python
import datetime

# 文字列の場合、repr() は引用符を追加します
print(repr("hello"))

# datetime オブジェクトの場合、曖昧さがありません
now = datetime.datetime.now()
print(repr(now))

# 独自のクラスに対して __repr__ を定義できます
class Person:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"Person(name='{self.name}')"

p = Person("John")
print(repr(p))
```

```output
'hello'
datetime.datetime(2023, 10, 27, 10, 0, 0, 123456)
Person(name='John')
```

## 関連リンク

- [チートシート：OOP の基礎](/cheatsheet/oop-basics)
- [チートシート：デバッグ](/cheatsheet/debugging)
- [チートシート：文字列フォーマット](/cheatsheet/string-formatting)
- [str()](/builtin/str)
- [ascii()](/builtin/ascii)
- [eval()](/builtin/eval)
- [format()](/builtin/format)

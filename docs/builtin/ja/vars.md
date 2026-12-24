---
title: 'Python 組み込み関数 vars() - Python チートシート'
description: 'モジュール、クラス、インスタンス、または__dict__属性を持つ任意のオブジェクトの__dict__属性を返します。'
---

# Python vars() ビルトイン関数

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#vars)より**
>
> モジュール、クラス、インスタンス、または __dict__ 属性を持つその他のオブジェクトの __dict__ 属性を返します。

## 導入

`vars()` 関数は、オブジェクトの `__dict__` 属性を返します。この辞書には、オブジェクトの書き込み可能な属性が含まれています。これは、オブジェクトのすべての属性を一度に確認するための便利な方法です。

引数なしで呼び出された場合、`vars()` は `locals()` と同様に機能し、ローカルシンボルテーブルの辞書を返します。

### 例

**オブジェクトの属性を取得する：**

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

my_person = Person("Dwight", 35)
print(vars(my_person))
```

```output
{'name': 'Dwight', 'age': 35}
```

**引数なしで `vars()` を使用する:**

```python
def my_function():
    x = 10
    print(vars())

my_function()
```

```output
{'x': 10}
```

## 関連リンク

- [チートシート：OOP の基本](/cheatsheet/oop-basics)
- [チートシート：デバッグ](/cheatsheet/debugging)
- [チートシート：辞書](/cheatsheet/dictionaries)
- [dir()](/builtin/dir)
- [object()](/builtin/object)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

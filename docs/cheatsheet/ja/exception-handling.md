---
title: 'Python 例外処理 - Python チートシート'
description: 'Python における例外処理とは、例外の発生に対応するプロセスです。'
labUrl: 'https://labex.io/ja/labs/python-python-exception-handling-633656?course=python-cheatsheet'
---

# Python 例外処理

> **[例外処理](https://en.wikipedia.org/wiki/Exception_handling)**
>
> コンピューティングおよびコンピュータプログラミングにおける例外処理とは、特別な処理を必要とする異常な、または例外的な状態である例外の発生に対応するプロセスです。

Python には、プログラムがエラーに遭遇したときに発生する多くの[組み込み例外](https://docs.python.org/3/library/exceptions.html)があり、人気の高い[Requests](https://requests.readthedocs.io/en/latest)のようなほとんどの外部ライブラリには、私たちが対処する必要のある独自の[カスタム例外](https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions)が含まれています。

## 基本的な例外処理

ゼロによる除算は数学的に真実であり、Python でそれを試みると、インタープリタは組み込み例外である[ZeroDivisionError](https://docs.python.org/3/library/exceptions.html#ZeroDivisionError)を発生させます。

```python
def divide(dividend , divisor):
    print(dividend / divisor)

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ZeroDivisionError: division by zero
```

プログラムの実行を停止させたくない、またはユーザーに理解できない出力を表示したくないとします。わかりやすく明確なメッセージを出力したい場合、`try`キーワードと`except`キーワードを使用して例外を**_処理_**する必要があります。

```python
# try-except: 例外を優雅に処理する
def divide(dividend , divisor):
    try:  # このコードを実行してみる
        print(dividend / divisor)
    except ZeroDivisionError:  # 特定の例外型をキャッチする
        print('You can not divide by 0')

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
```

:::quiz cheatsheet-exception-handling-1
Python で例外を処理するために使用されるキーワードは何ですか？

- [x] `try` および `except`
- [ ] `catch` および `handle`
- [ ] `error` および `rescue`
- [ ] `if` および `else`

Python では、例外を発生させる可能性のあるコードを示すために`try`を、発生した特定の例外を処理するために`except`を使用します。
:::

## 1 つの例外ブロックを使用した複数の例外の処理

複数の例外を 1 行で処理することもでき、複数の例外ブロックを作成する必要はありません。

```python
# 1 つの except ブロックで複数の例外を処理する
def divide(dividend , divisor):
    try:
        if (dividend == 10):
          var = 'str' + 1  # これは TypeError を発生させる
        else:
          print(dividend / divisor)
    except (ZeroDivisionError, TypeError) as error:  # 複数の例外型をキャッチする
        print(error)  # エラーメッセージを出力する

divide(dividend=20, divisor=5)
```

```output
4
```

```python
divide(dividend=10, divisor=5)
```

```output
can only concatenate str (not "int") to str
```

```python
divide(dividend=10, divisor=0)
```

```output
division by zero
```

:::quiz cheatsheet-exception-handling-2
単一の`except`ブロックで複数の例外タイプを処理できますか？

- [ ] いいえ、各例外タイプに対して個別の`except`ブロックを使用する必要があります
- [x] はい、`except (Exception1, Exception2)`のようにタプルに入れることで可能です
- [ ] はい、ただしそれらが関連している場合に限ります
- [ ] いいえ、Python はこれをサポートしていません

複数の例外タイプは、それらをタプルに入れることによって 1 つの`except`ブロックで処理できます：`except (ZeroDivisionError, TypeError) as error:`
:::

## 例外処理における Finally コード

`finally`セクション内のコードは、例外が発生したかどうかにかかわらず、常に実行されます。

```python
# finally ブロック：例外の発生に関係なく常に実行される
def divide(dividend , divisor):
    try:
        print(dividend / divisor)
    except ZeroDivisionError:
        print('You can not divide by 0')
    finally:  # 例外が発生しても常に実行される
        print('Execution finished')

divide(dividend=10, divisor=5)
```

```output
2.0
Execution finished
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
Execution finished
```

:::quiz cheatsheet-exception-handling-3
`finally`ブロックはいつ実行されますか？

- [ ] 例外が発生した場合のみ
- [ ] 例外が発生しなかった場合のみ
- [x] 例外が発生したかどうかにかかわらず、常に
- [ ] 決して

`finally`ブロックは、例外が発生したかどうかにかかわらず、常に実行されます。結果に関係なく実行する必要があるクリーンアップコードに役立ちます。
:::

## カスタム例外

カスタム例外は、Python の基本の`Exception`クラスを継承する`class`を作成することによって初期化され、`raise`キーワードを使用して発生させます。

```python
# カスタム例外：Exception クラスから継承して作成
class MyCustomException(Exception):
    pass

raise MyCustomException  # カスタム例外を発生させる
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException
```

カスタム例外メッセージを宣言するには、それをパラメーターとして渡すことができます。

```python
class MyCustomException(Exception):
    pass

raise MyCustomException('A custom message for my custom exception')
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException: A custom message for my custom exception
```

カスタム例外の処理は、他の例外と同じです。

```python
try:
    raise MyCustomException('A custom message for my custom exception')
except MyCustomException:
    print('My custom exception was raised')
```

```output
My custom exception was raised
```

:::quiz cheatsheet-exception-handling-4
Python でカスタム例外を作成するにはどうすればよいですか？

- [x] `Exception`クラスを継承するクラスを作成する
- [ ] `@exception`デコレータを使用する
- [ ] `Exception.create()`を呼び出す
- [ ] 特別なモジュールからインポートする

カスタム例外は、基本の`Exception`クラスを継承するクラスを定義することによって作成されます。その後、組み込み例外とまったく同じように発生させたり処理したりできます。
:::

## 関連リンク

- [制御フロー](/cheatsheet/control-flow)
- [breakpoint()](/builtin/breakpoint)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)

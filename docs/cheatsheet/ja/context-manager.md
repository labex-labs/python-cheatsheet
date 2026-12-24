---
title: 'Python コンテキストマネージャ - Python チートシート'
description: 'Python のコンテキストマネージャは広く使われていますが、その使用目的を理解している人は少ないです。ファイル読み書きで一般的に使用されるこれらのステートメントは、特定のプロセスでのみリソースが使用されることを保証し、システムメモリの節約とリソース管理の改善を支援します。'
labUrl: 'https://labex.io/ja/labs/python-python-context-manager-633650?course=python-cheatsheet'
---

# Python コンテキストマネージャ

Python のコンテキストマネージャは広く使用されていますが、その使用目的を理解している人はほとんどいません。ファイル読み書きで一般的に使用されるこれらのステートメントは、特定のプロセスでのみリソースが使用されることを保証することで、アプリケーションがシステムメモリを節約し、リソース管理を改善するのに役立ちます。

## with ステートメント

コンテキストマネージャとは、コンテキスト（コードブロック）の開始時と終了時に通知を受けるオブジェクトのことです。通常、`with`ステートメントと共に使用されます。これは通知の処理を担当します。

例えば、ファイルオブジェクトはコンテキストマネージャです。コンテキストが終了すると、ファイルオブジェクトは自動的に閉じられます。

```python
# コンテキストマネージャ：リソースのクリーンアップを自動的に処理
# 'with'ブロックを抜けるときにファイルは自動的に閉じられる
with open(filename) as f:  # 'f' はファイルオブジェクト
    file_contents = f.read()

# エラーが発生した場合でも、ここでファイルは自動的に閉じられる
```

:::quiz cheatsheet-context-manager-1
コンテキストマネージャ（`with`ステートメント）を使用する主な利点は何ですか？

- [x] エラーが発生した場合でも、リソースのクリーンアップを自動的に処理する
- [ ] コードの実行速度を向上させる
- [ ] 複数のファイルを同時に開くことができる
- [ ] すべてのエラーを防ぐ

コンテキストマネージャは、例外が発生した場合でも、リソース（ファイルなど）がブロックを終了するときに適切にクリーンアップされることを保証します。これにより、リソースリークやデータ損失を防ぎます。
:::

ブロックの実行が終了するものは何でも、コンテキストマネージャの終了メソッドが呼び出されます。これには例外が含まれ、エラーによって開いているファイルや接続から予期せず終了する場合に役立ちます。ファイルを閉じたり接続を切断したりせずにスクリプトを終了するのは悪い考えであり、データ損失やその他の問題を引き起こす可能性があります。コンテキストマネージャを使用することで、このようにして損害や損失を防ぐための予防措置が常に取られることを保証できます。

## 独自のコンテキストマネージャの記述

`contextlib.contextmanager`デコレータのおかげで、ジェネレータ構文を使用してコンテキストマネージャを記述することも可能です。

```python
# contextlib デコレータを使用した関数ベースのコンテキストマネージャ
import contextlib
@contextlib.contextmanager
def context_manager(num):
    print('Enter')  # yield の前のコードは__enter__で実行される
    try:
        yield num + 1   # yield された値が'cm'変数になる
    finally:
        print('Exit')    # yield の後のコードは__exit__で実行される

with context_manager(2) as cm:  # cm は yield された値 (3) を受け取る
    print('Right in the middle with cm = {}'.format(cm))
```

```output
Enter
Right in the middle with cm = 3
Exit
```

## クラスベースのコンテキストマネージャ

クラスベースのコンテキストマネージャを定義できます。主要なメソッドは`__enter__`と`__exit__`です。

```python
# クラスベースのコンテキストマネージャ：__enter__および__exit__メソッドを実装する
class ContextManager:
    def __enter__(self, *args, **kwargs):  # 'with'ブロックに入るときに呼び出される
        print("--enter--")
        return self  # 'as'変数として使用するオブジェクトを返すことができる

    def __exit__(self, *args):  # 'with'ブロックを抜けるときに呼び出される
        print("--exit--")

with ContextManager():  # 終了時に__enter__が呼び出され、次に__exit__が呼び出される
    print("test")
```

```output
--enter--
test
--exit--
```

:::quiz cheatsheet-context-manager-2
クラスがコンテキストマネージャとして使用されるために実装しなければならないメソッドは何ですか？

- [ ] `__init__` および `__del__`
- [x] `__enter__` および `__exit__`
- [ ] `open` および `close`
- [ ] `start` および `stop`

クラスベースのコンテキストマネージャは、`__enter__`（`with`ブロックに入るときに呼び出される）と`__exit__`（ブロックを抜けるときに呼び出される）を実装する必要があります。
:::

## 関連リンク

- [ファイルの読み書き](/cheatsheet/reading-and-writing-files)
- [例外処理](/cheatsheet/exception-handling)
- [デコレータ](/cheatsheet/decorators)
- [すべての開発者が知っておくべき 10 の必須ファイルシステム操作](/blog/python-pathlib-essentials)
- [open()](/builtin/open)

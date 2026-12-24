---
title: 'Python 組み込み関数 - Python チートシート'
description: 'Python インタープリタには、常に利用可能な多数の組み込み関数と型があります。'
labUrl: 'https://labex.io/ja/labs/python-python-built-in-functions-633648?course=python-cheatsheet'
---

# Python 組み込み関数

Python インタープリタには、常に利用可能な多数の関数と型が組み込まれています。

## Python 組み込み関数

| 関数                                                                 | 説明                                                                              |
| :------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| [abs()](/builtin/abs)                   | 数値の絶対値を返します。                                                          |
| [aiter()](/builtin/aiter)               | 非同期イテラブルの非同期イテレータを返します。                                    |
| [all()](/builtin/all)                   | イテラブルのすべての要素が真であれば True を返します。                            |
| [any()](/builtin/any)                   | イテラブルのいずれかの要素が真であれば True を返します。                          |
| [ascii()](/builtin/ascii)               | オブジェクトの表示可能な表現を含む文字列を返します。                              |
| [bin()](/builtin/bin)                   | 整数をバイナリ文字列に変換します。                                                |
| [bool()](/builtin/bool)                 | ブール値を返します。                                                              |
| [breakpoint()](/builtin/breakpoint)     | 呼び出し箇所でデバッガにドロップします。                                          |
| [bytearray()](/builtin/bytearray)       | 新しいバイト配列を返します。                                                      |
| [bytes()](/builtin/bytes)               | 新しい「bytes」オブジェクトを返します。                                           |
| [callable()](/builtin/callable)         | オブジェクト引数が呼び出し可能であれば True を、そうでなければ False を返します。 |
| [chr()](/builtin/chr)                   | 文字を表す文字列を返します。                                                      |
| [classmethod()](/builtin/classmethod)   | メソッドをクラスメソッドに変換します。                                            |
| [compile()](/builtin/compile)           | ソースをコードオブジェクトまたは AST オブジェクトにコンパイルします。             |
| [complex()](/builtin/complex)           | 値 real + imag\*1j を持つ複素数を返します。                                       |
| [delattr()](/builtin/delattr)           | オブジェクトが許可する場合、指定された属性を削除します。                          |
| [dict()](/builtin/dict)                 | 新しい辞書を作成します。                                                          |
| [dir()](/builtin/dir)                   | 現在のローカルスコープ内の名前のリストを返します。                                |
| [divmod()](/builtin/divmod)             | 商と剰余からなるペアの数値を返します。                                            |
| [enumerate()](/builtin/enumerate)       | 列挙オブジェクトを返します。                                                      |
| [eval()](/builtin/eval)                 | 式を評価および実行します。                                                        |
| [exec()](/builtin/exec)                 | この関数は動的な Python コードの実行をサポートします。                            |
| [filter()](/builtin/filter)             | イテラブルからイテレータを構築し、真のものを返します。                            |
| [float()](/builtin/float)               | 数値または文字列から浮動小数点数を返します。                                      |
| [format()](/builtin/format)             | 値を「フォーマットされた」表現に変換します。                                      |
| [frozenset()](/builtin/frozenset)       | 新しい frozenset オブジェクトを返します。                                         |
| [getattr()](/builtin/getattr)           | オブジェクトの指定された属性の値を返します。                                      |
| [globals()](/builtin/globals)           | 現在のモジュール名前空間を実装する辞書を返します。                                |
| [hasattr()](/builtin/hasattr)           | オブジェクトが指定された属性を持つ場合に True を返します。                        |
| [hash()](/builtin/hash)                 | オブジェクトのハッシュ値を返します。                                              |
| [help()](/builtin/help)                 | 組み込みヘルプシステムを呼び出します。                                            |
| [hex()](/builtin/hex)                   | 整数を小文字の 16 進数文字列に変換します。                                        |
| [id()](/builtin/id)                     | オブジェクトの「ID」を返します。                                                  |
| [input()](/builtin/input)               | 入力を受け取り、それを文字列に変換します。                                        |
| [int()](/builtin/int)                   | 数値または文字列から整数オブジェクトを構築します。                                |
| [isinstance()](/builtin/isinstance)     | オブジェクト引数がオブジェクトのインスタンスである場合に True を返します。        |
| [issubclass()](/builtin/issubclass)     | class が classinfo のサブクラスである場合に True を返します。                     |
| [iter()](/builtin/iter)                 | イテレータオブジェクトを返します。                                                |
| [len()](/builtin/len)                   | オブジェクトの長さ（アイテム数）を返します。                                      |
| [list()](/builtin/list)                 | 関数ではなく、ミュータブルなシーケンス型です。                                    |
| [locals()](/builtin/locals)             | 現在のローカルシンボルテーブルを更新して辞書を返します。                          |
| [map()](/builtin/map)                   | イテラブルのすべての項目に関数を適用するイテレータを返します。                    |
| [max()](/builtin/max)                   | イテラブル内の最大項目を返します。                                                |
| [min()](/builtin/min)                   | イテラブル内の最小項目を返します。                                                |
| [next()](/builtin/next)                 | イテレータから次の項目を取得します。                                              |
| [object()](/builtin/object)             | 新しい特徴のないオブジェクトを返します。                                          |
| [oct()](/builtin/oct)                   | 整数を 8 進数文字列に変換します。                                                 |
| [open()](/builtin/open)                 | ファイルを開き、対応するファイルオブジェクトを返します。                          |
| [ord()](/builtin/ord)                   | 文字の Unicode コードポイントを表す整数を返します。                               |
| [pow()](/builtin/pow)                   | base を exp の累乗で返します。                                                    |
| [print()](/builtin/print)               | オブジェクトをテキストストリームファイルに出力します。                            |
| [property()](/builtin/property)         | プロパティ属性を返します。                                                        |
| [repr()](/builtin/repr)                 | オブジェクトの印刷可能な表現を含む文字列を返します。                              |
| [reversed()](/builtin/reversed)         | 逆順イテレータを返します。                                                        |
| [round()](/builtin/round)               | 小数点以下 ndigits の精度に丸められた数値を返します。                             |
| [set()](/builtin/set)                   | 新しい set オブジェクトを返します。                                               |
| [setattr()](/builtin/setattr)           | これは getattr() のカウンターパートです。                                         |
| [slice()](/builtin/slice)               | インデックスのセットを表すスライスオブジェクトを返します。                        |
| [sorted()](/builtin/sorted)             | イテラブルから新しいソート済みリストを返します。                                  |
| [staticmethod()](/builtin/staticmethod) | メソッドを静的メソッドに変換します。                                              |
| [str()](/builtin/str)                   | オブジェクトの str バージョンを返します。                                         |
| [sum()](/builtin/sum)                   | start とイテラブルの項目を合計します。                                            |
| [super()](/builtin/super)               | 親または兄弟へのメソッド呼び出しを委任するプロキシオブジェクトを返します。        |
| [tuple()](/builtin/tuple)               | 関数ではなく、イミュータブルなシーケンス型です。                                  |
| [type()](/builtin/type)                 | オブジェクトの型を返します。                                                      |
| [vars()](/builtin/vars)                 | 辞書属性を持つ他のオブジェクトについて、その dict 属性を返します。                |
| [zip()](/builtin/zip)                   | 複数のイテラブルを並行して反復処理します。                                        |
| [**import**()](/builtin/import)         | この関数は import ステートメントによって呼び出されます。                          |

---
title: 'Python 組み込み関数 breakpoint() - Python チートシート'
description: 'この関数は、呼び出し箇所でデバッガを起動します。具体的には、引数とキーワード引数をそのまま渡して sys.breakpointhook() を呼び出します。デフォルトでは、sys.breakpointhook() は引数を取らずに pdb.set_trace() を呼び出します。これは、pdb を明示的にインポートしたり、デバッガに入るために入力するコード量を減らすための単なる便利な関数です。ただし、sys.breakpointhook() は別の関数に設定でき、breakpoint() はそれを自動的に呼び出し、選択したデバッガにドロップインできます。'
---

# Python の組み込み関数 breakpoint()

> **[Python 3 ドキュメント](https://docs.python.org/3/library/functions.html#breakpoint)より**
>
> この関数は、呼び出し箇所でデバッガに入ります [...].
>
>
> Python breakpoint() は指定された行で Python デバッガを呼び出します

## 導入

Python 3.7 で導入された`breakpoint()`関数は、コードの特定の場所で Python デバッガ（`pdb`）に入る簡単な方法を提供します。これは、手動で`pdb`をインポートして`pdb.set_trace()`を呼び出すことの便利な代替手段です。この関数はデバッグプロセスを簡素化し、変数の検査やコードの対話的なステップ実行を可能にします。

## 例

変数を検査するために`breakpoint()`を使用する方法を以下に示します。

```python
def calculate_sum(a, b):
    result = a + b
    # 返す前に 'result' を検査したい
    breakpoint()
    return result

# これを実行すると、'result' が計算された直後にデバッガが起動します
# その後、(Pdb) プロンプトで 'result' と入力するとその値を確認できます
# 実行を続行するには、'c' または 'continue' と入力します
final_sum = calculate_sum(10, 20)
print(final_sum)
```

```output
(Pdb) result
30
(Pdb) c
30
```

## 関連リンク

- [チートシート：デバッグ](/cheatsheet/debugging)
- [チートシート：制御フロー](/cheatsheet/control-flow)
- [print()](/builtin/print)
- [input()](/builtin/input)
- [eval()](/builtin/eval)
- [exec()](/builtin/exec)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

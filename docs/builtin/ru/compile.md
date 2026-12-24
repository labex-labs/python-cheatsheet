---
title: 'Встроенная функция compile() Python - Шпаргалка по Python'
description: 'Компилирует исходный код в объект кода или AST. Объекты кода могут быть выполнены с помощью exec() или eval(). source может быть обычной строкой, байтовой строкой или объектом AST. См. документацию модуля ast для получения информации о работе с объектами AST.'
---

# Встроенная функция Python compile()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#compile)**
>
> Компилирует исходный код в объект кода или AST. Объекты кода могут быть выполнены с помощью [exec()](/builtin/exec) или [eval()](/builtin/eval). source может быть обычной строкой, байтовой строкой или объектом AST. Обратитесь к документации модуля ast за информацией о том, как работать с объектами AST.

## Introduction

Встроенная функция `compile()` в Python используется для преобразования строки или объекта Абстрактного Синтаксического Дерева (AST) в объект кода. Этот объект кода затем может быть выполнен такими функциями, как [exec()](/builtin/exec) или [eval()](/builtin/eval).

## Example

Вот базовый пример того, как это работает:

```python
code_string = """
def hello_world():
    print('Hello, world!')

hello_world()
"""

# Компилируем строку в объект кода
# Режим 'exec' используется для последовательности операторов.
# Режим 'eval' используется для одного выражения.
# Режим 'single' используется для одного интерактивного оператора.
code_object = compile(code_string, '<string>', 'exec')

# Выполняем объект кода
exec(code_object)
```

```output
Hello, world!
```

## Relevant links

- [Cheat Sheet: Отладка](/cheatsheet/debugging)
- [exec()](/builtin/exec)
- [eval()](/builtin/eval)
- [breakpoint()](/builtin/breakpoint)

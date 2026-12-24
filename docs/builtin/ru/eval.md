---
title: 'Встроенная функция Python eval() - Шпаргалка по Python'
description: 'Аргументы: строка, а также необязательные словари globals и locals. Если предоставлен, globals должен быть словарем. Если предоставлен, locals может быть любым отображаемым объектом.'
---

# Встроенная функция Python eval()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#eval)**
>
> Аргументами являются строка и необязательные globals и locals. Если предоставлены, globals должны быть словарем. Если предоставлены, locals может быть любым отображающим объектом.

## Introduction

Встроенная функция `eval()` в Python разбирает строку как выражение Python и вычисляет его. Ее можно использовать для выполнения произвольного кода Python из строки, что может быть как мощным, так и рискованным. Она часто используется в ситуациях, когда необходимо вычислить динамически сгенерированные выражения, но ее следует использовать с осторожностью из-за потенциальных уязвимостей безопасности.

## Examples

```python
eval('1 + 4')
```

```output
5
```

```python
eval('print("Hello World!")')
```

```output
Hello World!
```

```python
x = 10
eval('x == 10')
```

```output
True
```

Функция `eval()` также может использоваться с функцией [print()](/builtin/print) для вывода результата в консоль.

## Relevant links

- [`compile()`](/builtin/compile)
- [`exec()`](/builtin/exec)
- [`globals()`](/builtin/globals)
- [`locals()`](/builtin/locals)
- [Debugging](/cheatsheet/debugging)

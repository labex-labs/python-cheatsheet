---
title: 'Встроенная функция Python any() - Шпаргалка по Python'
description: 'Возвращает True, если хотя бы один элемент итерируемого объекта истинен. Если итерируемый объект пуст, возвращает False.'
---

# Встроенная функция Python any()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#any)**
>
> Возвращает True, если хотя бы один элемент итерируемого объекта истинен. Если итерируемый объект пуст, возвращает False.

## Introduction

Встроенная функция `any()` в Python — это встроенная функция, которая проверяет, является ли хотя бы один элемент в итерируемом объекте `True`. Она возвращает `True`, если любой элемент оценивается как истинный, и `False`, если итерируемый объект пуст или все элементы ложны. Это полезно для быстрой проверки, выполняется ли условие для какого-либо элемента в коллекции.

## Examples

```python
# Все значения ложны (falsy)
any([0, '', False])

# Содержит одно истинное (truthy) значение (2)
any([0, 2, False])

# Пустой итерируемый объект считается ложным
any([])
```

```output
False
True
False
```

## Relevant links

- [Cheat Sheet: Control Flow](/cheatsheet/control-flow)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Data Types](/blog/python-data-types)
- [all()](/builtin/all)
- [bool()](/builtin/bool)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

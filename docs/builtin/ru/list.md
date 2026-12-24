---
title: 'Встроенная функция Python list() - Справочник по Python'
description: 'list на самом деле является изменяемым типом последовательности, а не функцией, как описано в разделе Списки и типы последовательностей — list, tuple, range.'
---

# Встроенная функция Python list()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#list)**
>
> Вместо функции list является изменяемым типом последовательности, как описано в Списки и типы последовательностей — [list](/builtin/list), [tuple](/builtin/tuple), [range](/builtin/range).

## Introduction

В Python `list` — это не функция, а встроенный изменяемый тип последовательности. Это означает, что это структура данных, которая может хранить упорядоченную коллекцию элементов, и вы можете изменять ее содержимое. Вы можете создать список, используя квадратные скобки `[]` или конструктор `list()`.

## Examples

```python
l = list()
print(l)
l.append(1)
l.append(2)
print(l)
```

```output
[]
[1, 2]
```

## Relevant links

- [Шпаргалка: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Шпаргалка: Генераторы (Comprehensions)](/cheatsheet/comprehensions)
- [Блог: Генераторы Python по шагам](/blog/python-comprehensions-step-by-step)
- [Блог: Типы данных Python](/blog/python-data-types)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [len()](/builtin/len)

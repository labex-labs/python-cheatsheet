---
title: 'Встроенная функция tuple() в Python - Шпаргалка по Python'
description: 'tuple на самом деле является неизменяемым типом последовательности, а не функцией, как описано в разделе Кортежи и типы последовательностей — list, tuple, range.'
---

# Встроенная функция Python tuple()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#tuple)**
>
> На самом деле tuple является не функцией, а неизменяемым типом последовательности, как описано в разделе Tuples and Sequence Types — list, tuple, range.

## Introduction

Хотя `tuple` технически является типом, его можно использовать как функцию для создания кортежей. Кортежи — это неизменяемые последовательности, что означает, что их нельзя изменить после создания.

Конструктор `tuple()` можно использовать для создания пустого кортежа или для преобразования итерируемого объекта (например, списка) в кортеж.

### Examples

**Создание пустого кортежа:**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Создание кортежа из списка:**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Relevant links

- [Cheat Sheet: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: \*args и \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Блог: Типы данных Python](/blog/python-data-types)
- [Блог: \*args и \*\*kwargs объяснены](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

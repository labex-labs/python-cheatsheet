---
title: 'Встроенная функция Python len() - Справочник по Python'
description: 'Возвращает длину (количество элементов) объекта. Аргументом может быть последовательность (строка, байты, кортеж, список, диапазон) или коллекция (словарь, множество, замороженное множество).'
---

# Встроенная функция Python len()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#len)**
>
> Возвращает длину (количество элементов) объекта. Аргументом может быть последовательность (например, строка, байты, [кортеж](/builtin/tuple), [список](/builtin/list) или [диапазон](/builtin/range)) или коллекция (например, [словарь](/builtin/dict), [множество](/builtin/set) или [неизменяемое множество](/builtin/frozenset)).

## Introduction

Встроенная функция `len()` в Python возвращает количество элементов (длину) объекта. Объектом может быть последовательность (например, строка, список, кортеж) или коллекция (например, словарь или множество).

## Example

Возвращает количество элементов объекта:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## Test of emptiness

> **Проверка на пустоту**
>
> Для проверки на пустоту строк, списков, словарей и т. д. не следует использовать
> `len`, а предпочесть прямое булево преобразование.

```python
a = [1, 2, 3]

# плохо
if len(a) > 0:  # вычисляется как True
    print("the list is not empty!")

# хорошо
if a:  # вычисляется как True
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## Relevant links

- [Cheat Sheet: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Словари](/cheatsheet/dictionaries)
- [Cheat Sheet: Множества](/cheatsheet/sets)
- [Blog: Типы данных Python](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

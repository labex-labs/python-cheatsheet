---
title: 'Встроенная функция Python bool() - Шпаргалка по Python'
description: 'Возвращает логическое значение (True или False). x преобразуется с использованием стандартной процедуры проверки истинности. Если x ложно или опущено, возвращается False; в противном случае возвращается True. Класс bool является подклассом int. Его нельзя наследовать далее. Его единственные экземпляры — False и True.'
---

# Встроенная функция Python bool()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#bool)**
>
> Возвращает логическое значение True или False. x преобразуется с использованием стандартной процедуры проверки истинности. Если x ложно или опущено, возвращается False; в противном случае возвращается True. Класс bool является подклассом int. Он не может быть далее подклассифицирован. Его единственными экземплярами являются False и True.

## Introduction

Встроенная функция `bool()` в Python — это встроенная функция, которая преобразует значение в логическое (`True` или `False`). Она следует стандартной процедуре проверки истинности, где такие значения, как `0`, `None` и пустые коллекции, считаются `False`, в то время как большинство других значений считаются `True`. Это имеет фундаментальное значение для управления потоком вашей программы с помощью условных операторов.

## Examples

### Falsy Values

Эти значения считаются `False`:

```python
bool(False)
bool(None)
bool(0)
bool(0.0)
bool('')      # пустая строка
bool([])      # пустой список
bool({})      # пустой словарь
bool(set())   # пустое множество
```

```output
False
False
False
False
False
False
False
False
```

### Truthy Values

Большинство других значений считаются `True`:

```python
bool(True)
bool(1)
bool(-1)
bool('hello')
bool([1, 2])
bool({'a': 1})
```

```output
True
True
True
True
True
True
```

## Relevant links

- [Шпаргалка: Управление потоком](/cheatsheet/control-flow)
- [Блог: Типы данных Python](/blog/python-data-types)
- [all()](/builtin/all)
- [any()](/builtin/any)
- [int()](/builtin/int)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [set()](/builtin/set)
- [dict()](/builtin/dict)
- [str()](/builtin/str)

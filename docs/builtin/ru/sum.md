---
title: 'Встроенная функция sum() Python - Справочник по Python'
description: 'Суммирует начальное значение и элементы итерируемого объекта слева направо и возвращает итог. Элементы итерируемого объекта обычно являются числами, а начальное значение не может быть строкой.'
---

# Встроенная функция Python sum()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#func-sum)**
>
> Суммирует начальное значение start и элементы итерируемого объекта слева направо и возвращает общую сумму. Элементы итерируемого объекта обычно являются числами, а начальное значение start не может быть строкой.

## Introduction

Функция `sum()` вычисляет сумму всех элементов в итерируемом объекте (например, списке или кортеже). Вы также можете указать необязательное начальное значение `start`, которое добавляется к общей сумме.

### Examples

**Суммирование списка чисел:**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Суммирование с начальным значением:**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Relevant links

- [Шпаргалка: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Шпаргалка: Генераторы (Comprehensions)](/cheatsheet/comprehensions)
- [Блог: Типы данных Python](/blog/python-data-types)
- [Модуль: itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

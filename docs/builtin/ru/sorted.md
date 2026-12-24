---
title: 'Встроенная функция Python sorted() - Шпаргалка по Python'
description: 'Возвращает новый отсортированный список из элементов итерируемого объекта.'
---

# Встроенная функция Python sorted()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#sorted)**
>
> Возвращает новый отсортированный список из элементов итерируемого объекта.

## Введение

Функция `sorted()` возвращает новый отсортированный список из элементов итерируемого объекта. Она не изменяет исходный итерируемый объект.

Вы также можете использовать параметр `reverse`, чтобы отсортировать в порядке убывания.

### Примеры

**Сортировка списка чисел:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Сортировка списка строк:**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**Сортировка в обратном порядке:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Связанные ссылки

- [Шпаргалка: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Шпаргалка: Словари](/cheatsheet/dictionaries)
- [Шпаргалка: Функции (для аргумента key)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

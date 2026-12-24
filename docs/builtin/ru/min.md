---
title: 'Встроенная функция Python min() - Шпаргалка по Python'
description: 'Возвращает наименьший элемент в итерируемом объекте или наименьший из двух или более аргументов.'
---

# Встроенная функция Python min()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#min)**
>
> Возвращает наименьший элемент в итерируемом объекте или наименьший из двух или более аргументов.

## Introduction

Функция `min()` является парной к [max()](/builtin/max). Ее можно использовать двумя способами:

1. С итерируемым объектом (например, [списком](/builtin/list) или [кортежем](/builtin/tuple)) она возвращает наименьший элемент.
2. С двумя или более аргументами она возвращает наименьший из них.

### Examples

**Нахождение минимума в итерируемом объекте:**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**Нахождение минимума из нескольких аргументов:**

```python
print(min(10, 20, 5))
```

```output
5
```

## Relevant links

- [Шпаргалка: Списки и Кортежи](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

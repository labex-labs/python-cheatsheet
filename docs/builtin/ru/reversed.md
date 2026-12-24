---
title: 'Встроенная функция Python reversed() - Шпаргалка по Python'
description: 'Возвращает обратный итератор. seq должен быть объектом, имеющим метод __reversed__() или поддерживающим протокол последовательности (метод __len__() и метод __getitem__() с целочисленными аргументами, начиная с 0).'
---

# Встроенная функция Python reversed()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#reversed)**
>
> Возвращает обратный итератор. seq должен быть объектом, который имеет метод __reversed__() или поддерживает протокол последовательности (метод __len__() и метод __getitem__() с целочисленными аргументами, начинающимися с 0).

## Введение

Функция `reversed()` возвращает обратный итератор. Это означает, что ее можно использовать для перебора последовательности (такой как [list](/builtin/list), [tuple](/builtin/tuple) или [string](/builtin/str)) в обратном порядке. Она не изменяет исходную последовательность, а вместо этого предоставляет новый итератор, который выдает элементы с конца к началу.

### Примеры

Чтобы получить обратный список, вы можете преобразовать итератор в список:

```python
my_list = [1, 2, 3, 4, 5]
reversed_list = list(reversed(my_list))
print(reversed_list)
```

```output
[5, 4, 3, 2, 1]
```

Вы также можете перебирать его напрямую в цикле `for`:

```python
for char in reversed("hello"):
    print(char)
```

```output
o
l
l
e
h
```

Вот еще один пример, демонстрирующий поведение итератора:

```python
i = reversed([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
3
2
1
```

## Связанные ссылки

- [Шпаргалка: Управление потоком (циклы for)](/cheatsheet/control-flow)
- [Шпаргалка: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [sorted()](/builtin/sorted)
- [len()](/builtin/len)
- [next()](/builtin/next)
- [list()](/builtin/list)
- [iter()](/builtin/iter)

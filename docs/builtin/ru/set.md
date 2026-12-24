---
title: 'Встроенная функция Python set() - Шпаргалка по Python'
description: 'Возвращает новый объект set, опционально с элементами, взятыми из итерируемого объекта. set — это встроенный класс. См. set и Типы множеств — set, frozenset для документации по этому классу.'
---

# Встроенная функция Python set()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#set)**
>
> Возвращает новый объект set, опционально с элементами, взятыми из итерируемого объекта. set — это встроенный класс. См. [set](/cheatsheet/sets) и Set Types — set, frozenset для документации об этом классе.

## Введение

Конструктор `set()` создает новый набор (set). Множество — это неупорядоченная коллекция уникальных элементов. Вы можете создать пустое множество или создать множество из итерируемого объекта.

### Примеры

**Создание пустого множества:**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Создание множества из списка (дубликаты удаляются):**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Связанные ссылки

- [Шпаргалка: Множества (Sets)](/cheatsheet/sets)
- [Шпаргалка: Генераторы (Comprehensions)](/cheatsheet/comprehensions)
- [Блог: Множества Python — Что, Зачем, Как](/blog/python-sets-what-why-how)
- [Блог: Типы данных Python](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

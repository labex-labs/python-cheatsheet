---
title: 'Встроенная функция Python frozenset() - Шпаргалка по Python'
description: 'Возвращает новый объект frozenset, опционально с элементами, взятыми из итерируемого объекта. frozenset — это встроенный класс. См. frozenset и Типы множеств — set, frozenset для документации по этому классу.'
---

# Встроенная функция Python frozenset()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Возвращает новый объект frozenset, необязательно с элементами, взятыми из итерируемого объекта. [frozenset](/builtin/frozenset) — это встроенный класс. См. [frozenset](/builtin/frozenset) и Типы множеств — [set](/builtin/set), [frozenset](/builtin/frozenset) для получения документации об этом классе.

## Введение

Функция `frozenset()` в Python — это встроенная функция, которая создает неизменяемое, хешируемое множество из итерируемого объекта. В отличие от обычного `set`, `frozenset` нельзя изменить после его создания, что означает, что вы не можете добавлять или удалять элементы. Эта неизменяемость делает его пригодным для использования в качестве ключа словаря или в качестве элемента в другом множестве.

## Примеры

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Связанные ссылки

- [`set()`](/builtin/set)
- [Множества (Sets)](/cheatsheet/sets)
- [Множества Python: Что, Зачем и Как](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

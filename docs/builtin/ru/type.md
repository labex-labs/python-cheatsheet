---
title: 'Встроенная функция Python type() - Шпаргалка по Python'
description: 'С одним аргументом возвращает тип объекта. Возвращаемое значение — объект типа, как правило, тот же, что возвращается методом object.__class__.'
---

# Встроенная функция Python type()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#type)**
>
> С одним аргументом возвращает тип объекта. Возвращаемое значение является объектом типа и, как правило, тем же объектом, что возвращается при вызове object.__class__.

## Введение

Функция `type()` в Python — это встроенная функция, которая возвращает тип объекта. Это фундаментальный инструмент для понимания типов данных, с которыми вы работаете в Python.

## Примеры

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## Связанные ссылки

- [Типы данных Python](/blog/python-data-types/)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

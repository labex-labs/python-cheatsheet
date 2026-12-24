---
title: 'Встроенная функция Python dict() - Шпаргалка по Python'
description: 'Создание нового словаря. Объект dict — это класс словаря. См. dict и Типы отображений — dict для документации по этому классу.'
---

# Встроенная функция Python dict()

> **Из [документации Python 3](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Создает новый словарь. Объект `dict` — это класс словаря.

Конструктор `dict()` в Python — это универсальный способ создания словарей.

Вы можете создать пустой словарь, или создать словарь из аргументов ключевого слова или из [итерируемого объекта](/builtin/iter) пар ключ-значение.

## Примеры

**Создание пустого словаря:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Создание словаря с аргументами ключевого слова:**

```python
# Использование аргументов ключевого слова
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Создание словаря из итерируемого объекта:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Создание пустого словаря:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Связанные ссылки

- [`iter()`](/builtin/iter)
- [Словари (Dictionaries)](/cheatsheet/dictionaries)
- [Типы данных](/cheatsheet/basics#Типы-данных)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

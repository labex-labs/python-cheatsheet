---
title: 'Встроенная функция Python vars() - Шпаргалка по Python'
description: 'Возвращает атрибут __dict__ модуля, класса, экземпляра или любого другого объекта с атрибутом __dict__.'
---

# Встроенная функция Python vars()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#vars)**
>
> Возвращает атрибут __dict__ модуля, класса, экземпляра или любого другого объекта, имеющего атрибут __dict__.

## Introduction

Функция `vars()` возвращает атрибут `__dict__` объекта. Этот словарь содержит записываемые атрибуты объекта. Это удобный способ увидеть все атрибуты объекта сразу.

При вызове без аргументов `vars()` действует как `locals()`, возвращая словарь локальной таблицы символов.

### Examples

**Получение атрибутов объекта:**

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

my_person = Person("Dwight", 35)
print(vars(my_person))
```

```output
{'name': 'Dwight', 'age': 35}
```

**Использование `vars()` без аргументов:**

```python
def my_function():
    x = 10
    print(vars())

my_function()
```

```output
{'x': 10}
```

## Relevant links

- [Cheat Sheet: Основы ООП](/cheatsheet/oop-basics)
- [Cheat Sheet: Отладка](/cheatsheet/debugging)
- [Cheat Sheet: Словари](/cheatsheet/dictionaries)
- [dir()](/builtin/dir)
- [object()](/builtin/object)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

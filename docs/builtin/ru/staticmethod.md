---
title: 'Встроенная функция staticmethod() Python - Шпаргалка по Python'
description: 'Преобразование метода в статический метод.'
---

# Встроенная функция Python staticmethod()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#staticmethod)**
>
> Преобразует метод в статический метод.

## Введение

Декоратор `@staticmethod` преобразует метод таким образом, что он принадлежит классу, но не получает класс или экземпляр в качестве первого аргумента. Это полезно для создания служебных функций, которые логически связаны с классом, но не зависят от состояния класса или экземпляра.

Статический метод можно вызывать как у самого класса, так и у экземпляра.

### Пример

Вот как определить и вызвать статический метод:

```python
class MathHelper:
    @staticmethod
    def add(x, y):
        return x + y

# Вызов у класса
result1 = MathHelper.add(5, 3)
print(result1)

# Вызов у экземпляра
helper = MathHelper()
result2 = helper.add(10, 20)
print(result2)
```

```output
8
30
```

Статический метод не имеет доступа к классу (`cls`) или экземпляру (`self`). По сути, это обычная функция, вынесенная в пространство имен класса.

## Связанные ссылки

- [Шпаргалка: Основы ООП](/cheatsheet/oop-basics)
- [Шпаргалка: Декораторы](/cheatsheet/decorators)
- [Шпаргалка: Функции](/cheatsheet/functions)
- [classmethod()](/builtin/classmethod)
- [property()](/builtin/property)

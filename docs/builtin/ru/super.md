---
title: 'Встроенная функция Python super() - Шпаргалка по Python'
description: 'Возвращает прокси-объект, который делегирует вызовы методов родительскому или одноклассному классу. Это полезно для доступа к унаследованным методам, которые были переопределены в классе.'
---

# Встроенная функция Python super()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#super)**
>
> Возвращает прокси-объект, который делегирует вызовы методов классу-родителю или одноклассному классу. Это полезно для доступа к унаследованным методам, которые были переопределены в классе.

## Введение

Функция `super()` используется для вызова метода из родительского класса. Это особенно полезно при наследовании, когда вы хотите расширить функциональность метода родителя, не переопределяя его полностью.

### Пример

```python
class Parent:
    def greet(self):
        print("Hello from Parent")

class Child(Parent):
    def greet(self):
        # Call the parent's greet method
        super().greet()
        print("Hello from Child")

c = Child()
c.greet()
```

```output
Hello from Parent
Hello from Child
```

## Связанные ссылки

- [Шпаргалка: Основы ООП](/cheatsheet/oop-basics)
- [Шпаргалка: Декораторы](/cheatsheet/decorators)
- [Шпаргалка: Функции](/cheatsheet/functions)
- [object()](/builtin/object)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)
- [classmethod()](/builtin/classmethod)
- [staticmethod()](/builtin/staticmethod)
- [property()](/builtin/property)

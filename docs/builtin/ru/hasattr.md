---
title: 'Встроенная функция Python hasattr() - Шпаргалка по Python'
description: 'Аргументы — объект и строка. Результат — True, если строка является именем одного из атрибутов объекта, и False в противном случае. (Это реализуется вызовом getattr(object, name) и проверкой, вызывает ли он AttributeError.)'
---

# Встроенная функция Python hasattr()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#hasattr)**
>
> Аргументами являются объект и строка. Результат равен `True`, если строка является именем одного из атрибутов объекта, и `False` в противном случае. (Это реализовано путем вызова [getattr(object, name)](/builtin/getattr) и проверки, вызывает ли он исключение `AttributeError` или нет.)

## Introduction

Функция `hasattr()` проверяет, имеет ли объект заданный атрибут. Она принимает объект и имя атрибута (в виде строки) в качестве аргументов и возвращает `True`, если атрибут существует, и `False` в противном случае.

### Example

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Relevant links

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [Основы ООП](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

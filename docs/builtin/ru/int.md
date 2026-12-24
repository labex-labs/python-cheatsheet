---
title: 'Встроенная функция Python int() - Шпаргалка по Python'
description: 'Возвращает целочисленный объект, созданный из числа или строки x, или 0, если аргументы не предоставлены.'
---

# Встроенная функция Python int()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#int)**
>
> Возвращает целочисленный объект, созданный из числа или строки x, или возвращает 0, если аргументы не предоставлены.

## Введение

Функция `int()` в Python — это встроенная функция, которая позволяет преобразовать значение в целое число. Она может принимать строку или число в качестве аргумента и возвращать эквивалентное целое число. Это особенно полезно, когда вам необходимо выполнить математические операции, требующие целых чисел, или когда вам нужно убедиться, что значение имеет тип `int`.

## Примеры

```python
# преобразовать строку в целое число
from_integer = int('29')
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'int'>
```

```python
# преобразовать float в целое число
from_float = int(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3
<class 'int'>
```

```python
# вернуть 0, если аргументы не предоставлены
int()
```

```output
0
```

## Связанные ссылки

- [float()](/builtin/float)
- [str()](/builtin/str)
- [hex()](/builtin/hex)
- [oct()](/builtin/oct)
- [bin()](/builtin/bin)
- [Типы данных Python](/blog/python-data-types)
- [bool()](/builtin/bool)
- [complex()](/builtin/complex)

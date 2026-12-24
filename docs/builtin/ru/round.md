---
title: 'Встроенная функция Python round() - Шпаргалка по Python'
description: 'Возвращает число, округленное до указанного количества знаков после запятой (ndigits). Если ndigits не указан или равен None, возвращает ближайшее целое число.'
---

# Встроенная функция Python round()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#round)**
>
> Возвращает число, округленное до ndigits знаков после десятичной точки. Если ndigits не указан или равен None, возвращает ближайшее целое число.

## Introduction

Функция `round()` округляет число до указанного количества знаков после запятой. Если количество знаков после запятой не указано, она округляет до ближайшего целого числа.

Обратите внимание, что `round()` использует правило "округление до ближайшего четного числа" для чисел, оканчивающихся на .5, что означает округление до ближайшего четного целого числа.

### Examples

```python
# Round to the nearest integer
print(round(3.14))
print(round(3.8))

# Round to a specified number of decimal places
print(round(3.14159, 2))

# "Round half to even"
print(round(2.5))
print(round(3.5))
```

```output
3
4
3.14
2
4
```

## Relevant links

- [Blog: Типы данных Python](/blog/python-data-types)
- [Cheat Sheet: Форматирование строк](/cheatsheet/string-formatting)
- [format()](/builtin/format)
- [abs()](/builtin/abs)
- [float()](/builtin/float)
- [int()](/builtin/int)

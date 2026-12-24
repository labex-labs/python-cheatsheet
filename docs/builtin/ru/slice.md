---
title: 'Встроенная функция Python slice() - Шпаргалка по Python'
description: 'Возвращает объект среза, представляющий набор индексов, указанных с помощью range(start, stop, step). Аргументы start и step по умолчанию равны None. Объекты среза имеют атрибуты данных только для чтения start, stop и step, которые просто возвращают значения аргументов (или их значения по умолчанию).'
---

# Встроенная функция Python slice()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#slice)**
>
> Возвращает объект среза, представляющий набор индексов, заданных с помощью range(start, stop, step). Аргументы start и step по умолчанию равны None. Объекты slice имеют доступные только для чтения атрибуты данных start, stop и step, которые просто возвращают значения аргументов (или их значения по умолчанию).

## Introduction

Функция `slice()` в Python возвращает объект среза, который можно использовать для нарезки последовательностей, таких как списки, кортежи или строки. Объект среза представляет набор индексов, заданных с помощью `start`, `stop` и `step`.

## Examples

```python
furniture = ['table', 'chair', 'rack', 'shelf']

print(furniture[0:4])
print(furniture[1:3])
print(furniture[0:-1])
print(furniture[:2])
print(furniture[1:])
print(furniture[:])
```

```output
['table', 'chair', 'rack', 'shelf']
['chair', 'rack']
['table', 'chair', 'rack']
['table', 'chair']
['chair', 'rack', 'shelf']
['table', 'chair', 'rack', 'shelf']
```

Нарезка полного списка выполнит копирование:

```python
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]
print(spam2)

spam.append('dog')
print(spam)
print(spam2)
```

```output
['cat', 'bat', 'rat', 'elephant']
['cat', 'bat', 'rat', 'elephant', 'dog']
['cat', 'bat', 'rat', 'elephant']
```

## Relevant links

- [Шпаргалка: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Шпаргалка: Манипулирование строками](/cheatsheet/manipulating-strings)
- [Шпаргалка: Генераторы (Comprehensions)](/cheatsheet/comprehensions)
- [Модуль: itertools (islice)](/modules/itertools-module)
- [range()](/builtin/range)
- [len()](/builtin/len)
- [reversed()](/builtin/reversed)
- [sorted()](/builtin/sorted)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [map()](/builtin/map)
- [filter()](/builtin/filter)

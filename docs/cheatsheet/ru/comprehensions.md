---
title: 'Генераторы Python - Шпаргалка по Python'
description: 'Генераторы списков предоставляют краткий способ создания списков'
labUrl: 'https://labex.io/ru/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Генераторы Python (Comprehensions)

Генераторы списков (List Comprehensions) — это особый синтаксис, который позволяет создавать списки из других списков и невероятно полезен при работе с числами и одним или двумя уровнями вложенных циклов `for`.

> **Из руководства Python 3 [tutorial](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)**
>
> Генераторы списков предоставляют краткий способ создания списков. [...] или для создания подпоследовательности тех элементов, которые удовлетворяют определенному условию.

## От цикла к списковому включению

Читайте части `for` в порядке вложенности циклов. Фильтруйте каждую строку до преобразования. Условие `if` в конце отбирает элементы, а `if ... else` в начале выбирает значение.

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

Для подсчёта суммы передайте генератор в `sum`, чтобы не создавать промежуточный список.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## Генератор списка (List comprehension)

Вот как мы создаем новый список из существующей коллекции с помощью цикла `For Loop`:

```python
# Традиционный подход: создание списка с помощью цикла for
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

А вот как мы делаем то же самое с помощью генератора списка (List Comprehension):

```python
# Генератор списка: краткий способ создания нового списка
# Синтаксис: [expression for item in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # Создать список со всеми именами
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
What is the basic syntax of a list comprehension?

- [x] `[expression for item in iterable]`
- [ ] `(expression for item in iterable)`
- [ ] `{expression for item in iterable}`
- [ ] `expression for item in iterable`

List comprehensions use square brackets `[]` with the syntax `[expression for item in iterable]`. This creates a new list by applying the expression to each item.
:::

Мы можем сделать то же самое с числами:

```python
# Вложенный генератор списка: создание кортежей из двух диапазонов
# Эквивалентно вложенным циклам for
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## Добавление условий

Если мы хотим, чтобы `new_list` содержал только имена, начинающиеся с 'C', с помощью цикла `for` мы бы сделали это так:

```python
# Традиционный подход: фильтрация с условием if
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # Фильтрация имен, начинающихся с 'C'
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

В генераторе списка мы добавляем оператор `if` в конец:

```python
# Генератор списка с условием: фильтрация элементов
# Синтаксис: [expression for item in iterable if condition]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
Where does the `if` condition go in a list comprehension?

- [ ] Before the `for` keyword
- [x] After the `for` clause
- [ ] Inside the expression
- [ ] Before the square brackets

In a list comprehension, the `if` condition comes after the `for` clause: `[expression for item in iterable if condition]`. This filters items based on the condition.
:::

Чтобы использовать оператор `if-else` в генераторе списка:

```python
# Генератор списка с if-else: условное выражение
# Синтаксис: [expression_if_true if condition else expression_if_false for item in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # Удвоить четные числа
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **Генераторы множеств и словарей (Set and Dict comprehensions)**
>
> Основы генераторов списков также применимы к **множествам** (sets) и **словарям** (dictionaries).

## Генератор множества (Set comprehension)

```python
# Генератор множества: создание множества с использованием синтаксиса генератора
# Синтаксис: {expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # Преобразовать все строки в верхний регистр
```

```output
{"ABC", "DEF"}
```

## Генератор словаря (Dict comprehension)

```python
# Генератор словаря: поменять местами ключи и значения
# Синтаксис: {key_expression: value_expression for item in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # Поменять местами пары ключ-значение
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
What syntax is used for dictionary comprehensions?

- [ ] `[key: value for item in iterable]`
- [ ] `(key: value for item in iterable)`
- [x] `{key_expression: value_expression for item in iterable}`
- [ ] `{key, value for item in iterable}`

Dictionary comprehensions use curly braces `{}` with the syntax `{key_expression: value_expression for item in iterable}`, similar to list comprehensions but with key-value pairs.
:::

Генератор списка может быть создан из словаря:

```python
# Генератор списка из словаря: создание отформатированных строк
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # Формат как "KEY:value"
```

```output
['NAME:Pooka', 'AGE:5']
```

## Связанные ссылки

- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Python Sets](/cheatsheet/sets)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Типы данных](/cheatsheet/basics#Типы-данных)

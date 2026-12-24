---
title: 'Python Args и Kwargs – Шпаргалка по Python'
description: 'Args и kwargs могут показаться сложными, но на самом деле их легко понять. Они придают функциям гибкость и улучшают читаемость кода.'
labUrl: 'https://labex.io/ru/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Аргументы и Kwargs Python

> **[Python args and kwargs Made Easy](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` и `**kwargs` могут показаться пугающими, но правда в том, что их не так уж сложно понять, и они могут наделить ваши функции большой гибкостью.

## Args и Kwargs

`*args` и `**kwargs` позволяют передавать неопределенное количество позиционных и именованных аргументов при вызове функции.

```python
# Define a function that accepts any number of positional and keyword arguments
def some_function(*args, **kwargs):
    pass

# Call with any number of positional arguments
some_function(arg1, arg2, arg3)

# Call with any number of keyword arguments
some_function(key1=arg1, key2=arg2, key3=arg3)

# Call with both positional and keyword arguments
some_function(arg, key1=arg1)

# Or call with no arguments at all
some_function()
```

> **Python conventions**
>
> Слова `*args` и `**kwargs` являются соглашениями. Они не навязываются интерпретатором, но считаются хорошей практикой в сообществе Python.

## args

Вы можете получить доступ к _аргументам_ через переменную `args`:

```python
# *args collects positional arguments into a tuple
def some_function(*args):
    print(f'Arguments passed: {args} as {type(args)}')

# Pass multiple arguments - they'll be collected into args tuple
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passed: ('arg1', 'arg2', 'arg3') as <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
В какой тип данных собираются аргументы `*args`?

- [ ] Список
- [x] Кортеж (tuple)
- [ ] Словарь
- [ ] Множество (set)

Параметр `*args` собирает позиционные аргументы в кортеж. Это позволяет функции принимать любое количество позиционных аргументов.
:::

## kwargs

Именованные аргументы (keywords) доступны через переменную `kwargs`:

```python
# **kwargs collects keyword arguments into a dictionary
def some_function(**kwargs):
    print(f'keywords: {kwargs} as {type(kwargs)}')

# Pass keyword arguments - they'll be collected into kwargs dict
some_function(key1='arg1', key2='arg2')
```

```output
keywords: {'key1': 'arg1', 'key2': 'arg2'} as <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
В какой тип данных собираются аргументы `**kwargs`?

- [ ] Список
- [ ] Кортеж (tuple)
- [x] Словарь
- [ ] Множество (set)

Параметр `**kwargs` собирает именованные аргументы в словарь. Это позволяет функции принимать любое количество именованных аргументов.
:::

## Распаковка аргументов при вызове

`*` распаковывает итерируемый объект в позиционные аргументы, а `**` передаёт элементы словаря как именованные аргументы. Повторная передача одного параметра вызывает `TypeError`.

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## Relevant links

- [Функции](/cheatsheet/functions)
- [Списки и Кортежи](/cheatsheet/lists-and-tuples)
- [Словари Python](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

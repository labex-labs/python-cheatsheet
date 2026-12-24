---
title: 'Встроенная функция format() Python - Шпаргалка по Python'
description: 'Преобразует значение в «форматированное» представление, управляемое format_spec. Интерпретация format_spec зависит от типа аргумента value. [...].'
---

# Встроенная функция Python format()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#format)**
>
> Преобразует значение в «отформатированное» представление, управляемое format_spec. Интерпретация format_spec будет зависеть от типа аргумента value. [...].

## Introduction

Функция `format()` в Python — это универсальная встроенная функция, которая позволяет создавать отформатированные строки. Она предоставляет способ встраивать значения в строку, контролировать их выравнивание и указывать их представление, например, количество десятичных знаков или заполнение.

Функция [format()](/builtin/format) форматирует указанное значение в указанный формат.

## Examples

```python
name = 'Micheal'
company = 'Dunder Mifflin'

print("My name is {0} and I work for {1}.".format(name, company))

# Formatting string (faster and easier)
print(f"My name is {name} and I work for {company}.")
```

```output
My name is Micheal and I work for Dunder Mifflin.
My name is Micheal and I work for Dunder Mifflin.
```

## Relevant links

- [str()](/builtin/str/)
- [String Formatting](/cheatsheet/string-formatting)
- [Manipulating Strings](/cheatsheet/manipulating-strings)
- [print()](/builtin/print)

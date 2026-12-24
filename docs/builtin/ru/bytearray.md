---
title: 'Встроенная функция Python bytearray() - Шпаргалка по Python'
description: 'Возвращает новый массив байтов. Класс bytearray представляет собой изменяемую последовательность целых чисел в диапазоне [...]. Он имеет большинство обычных методов изменяемых последовательностей, описанных в Mutable Sequence Types, а также большинство методов, присущих типу bytes [...]'
---

# Встроенная функция Python bytearray()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#bytearray)**
>
> Возвращает новый массив байтов. Класс bytearray представляет собой изменяемую последовательность целых чисел в диапазоне [...]. Он имеет большинство обычных методов изменяемых последовательностей, описанных в Mutable Sequence Types, а также большинство методов, которые есть у типа bytes [...].

## Introduction

Функция `bytearray()` возвращает новый массив байтов. Этот объект представляет собой изменяемую последовательность целых чисел в диапазоне $0 \le x < 256$. По сути, это изменяемая версия объекта `bytes`, что означает, что вы можете изменять его содержимое после создания. Это полезно для работы с двоичными данными, которые необходимо изменять на месте.

## Examples

```python
# Create a bytearray from a string with a specific encoding
ba1 = bytearray("hello", "utf-8")
print(ba1)
```

```output
bytearray(b'hello')
```

```python
# Create a bytearray from a list of integers
ba2 = bytearray([72, 101, 108, 108, 111])
print(ba2)
```

```output
bytearray(b'Hello')
```

```python
# Modify a bytearray (it's mutable)
ba2[0] = 104  # ASCII for 'h'
ba2.append(33)  # ASCII for '!'
print(ba2)
```

```output
bytearray(b'hello!')
```

## Relevant links

- [Cheat Sheet: Чтение и запись файлов](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: Списки и кортежи](/cheatsheet/lists-and-tuples)
- [Blog: Типы данных Python](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [str()](/builtin/str)
- [memoryview()](/builtin/memoryview)
- [open()](/builtin/open)
- [int()](/builtin/int)

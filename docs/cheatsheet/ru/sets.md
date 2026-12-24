---
title: 'Множества Python - Шпаргалка по Python'
description: 'Python оснащен несколькими встроенными типами данных для организации информации. Эти структуры включают списки, словари, кортежи и множества.'
labUrl: 'https://labex.io/ru/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Множества Python

Python оснащен несколькими встроенными типами данных, которые помогают нам организовывать наши данные. Эти структуры включают списки (lists), словари (dictionaries), кортежи (tuples) и **множества (sets)**.

> **Из [документации Python 3](https://docs.python.org/3/tutorial/datastructures.html#sets)**
>
> Множество — это неупорядоченная коллекция без повторяющихся элементов. Основные варианты использования включают проверку членства и устранение дублирующихся записей.

## Инициализация множества

Существует два способа создания множеств: с использованием фигурных скобок `{}` и встроенной функции `set()`.

> **Пустые множества**
>
> При создании множества убедитесь, что вы не используете пустые фигурные скобки `{}`, иначе вместо множества вы получите пустой словарь.

```python
# Create set using curly braces or set() function
s = {1, 2, 3}  # Using curly braces
s = set([1, 2, 3])  # Using set() constructor

# Warning: empty {} creates a dictionary, not a set
s = {}  # this will create a dictionary instead of a set
type(s)  # Returns <class 'dict'>
```

```output
<class 'dict'>
```

## Неупорядоченные коллекции уникальных элементов

Множество автоматически удаляет все повторяющиеся значения.

```python
# Sets automatically remove duplicates
s = {1, 2, 3, 2, 3, 4}  # Duplicates are removed
s  # Returns {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
What happens when you create a set with duplicate values?

- [x] Duplicates are automatically removed
- [ ] An error is raised
- [ ] The set keeps all duplicates
- [ ] Only the first occurrence is kept

Sets automatically remove duplicate values. A set is an unordered collection with no duplicate elements.
:::

И как неупорядоченный тип данных, они не могут быть проиндексированы.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## Добавление и обновление множества (set add and update)

Используя метод `add()`, мы можем добавить один элемент в множество.

```python
# add() method: add a single element to the set
s = {1, 2, 3}
s.add(4)  # Add element 4
s
```

```output
{1, 2, 3, 4}
```

А с помощью `update()` можно добавить несколько элементов:

```python
# update() method: add multiple elements from an iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Add multiple elements (duplicates ignored)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## Удаление элемента из множества (set remove and discard)

Оба метода удалят элемент из множества, но `remove()` вызовет ошибку `key error`, если значение не существует.

```python
# remove() method: remove element, raises KeyError if not found
s = {1, 2, 3}
s.remove(3)  # Remove element 3
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` не вызовет никаких ошибок.

```python
# discard() method: remove element, no error if not found
s = {1, 2, 3}
s.discard(3)  # Remove element 3 (safe, no error if missing)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
What is the difference between `remove()` and `discard()` methods for sets?

- [ ] `remove()` removes one element, `discard()` removes all
- [ ] There is no difference
- [x] `remove()` raises an error if element doesn't exist, `discard()` does not
- [ ] `remove()` is faster

Both methods remove an element from a set, but `remove()` raises a `KeyError` if the element doesn't exist, while `discard()` does nothing if the element is missing.
:::

## Объединение множеств (set union)

`union()` или `|` создаст новое множество со всеми элементами из предоставленных множеств.

```python
# union(): combine all elements from multiple sets (no duplicates)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # or 's1 | s2' - returns {1, 2, 3, 4, 5}
```

```output
{1, 2, 3, 4, 5}
```

## Пересечение множеств (set intersection)

`intersection()` или `&` вернет множество, содержащее только те элементы, которые являются общими для всех множеств.

```python
# intersection(): return elements common to all sets
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # or 's1 & s2 & s3' - returns {3}
```

```output
{3}
```

:::quiz cheatsheet-sets-3
What does `intersection()` return for sets?

- [ ] All elements from all sets
- [x] Only elements that are common to all sets
- [ ] Elements in the first set but not in others
- [ ] Elements in either set but not both

The `intersection()` method returns a set containing only elements that are present in all the sets being compared.
:::

## Разность множеств (set difference)

`difference()` или `-` вернет только те элементы, которые уникальны для первого множества (множества, к которому применяется метод).

```python
# difference(): return elements in first set but not in others
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # or 's1 - s2' - returns {1}
```

```output
{1}
```

```python
s2.difference(s1) # or 's2 - s1'
```

```output
{4}
```

## Симметричная разность множеств (set symmetric_difference)

`symmetric_difference()` или `^` вернет все элементы, которые не являются общими для множеств.

```python
# symmetric_difference(): return elements in either set, but not both
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # or 's1 ^ s2' - returns {1, 4}
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
What does `symmetric_difference()` return for two sets?

- [ ] All elements from both sets
- [ ] Only elements common to both sets
- [ ] Elements in the first set but not in the second
- [x] Elements in either set, but not in both

The `symmetric_difference()` method returns a set containing elements that are in either set, but not in both sets.
:::

## Многократная проверка принадлежности

Создайте множество для поиска один раз. Фильтруйте исходный список, чтобы сохранить порядок и повторы.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Связанные ссылки

- [Типы данных](/cheatsheet/basics#Типы-данных)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)

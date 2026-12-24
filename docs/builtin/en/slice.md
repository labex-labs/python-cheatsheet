---
title: Python slice() built-in function - Python Cheat Sheet
description: Return a slice object representing the set of indices specified by range(start, stop, step). The start and step arguments default to None. Slice objects have read-only data attributes start, stop, and step which merely return the argument values (or their default).
---

# Python slice() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#slice)**
>
> Return a slice object representing the set of indices specified by range(start, stop, step). The start and step arguments default to None. Slice objects have read-only data attributes start, stop, and step which merely return the argument values (or their default).

## Introduction

The `slice()` function in Python returns a slice object that can be used to slice sequences like lists, tuples, or strings. A slice object represents a set of indices specified by `start`, `stop`, and `step`.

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

Slicing the complete list will perform a copy:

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

- [Cheat Sheet: Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Manipulating Strings](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Module: itertools (islice)](/modules/itertools-module)
- [range()](/builtin/range)
- [len()](/builtin/len)
- [reversed()](/builtin/reversed)
- [sorted()](/builtin/sorted)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [map()](/builtin/map)
- [filter()](/builtin/filter)

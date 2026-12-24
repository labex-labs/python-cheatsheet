---
title: Python next() built-in function - Python Cheat Sheet
description: Retrieve the next item from the iterator by calling its __next__() method. If default is given, it is returned if the iterator is exhausted, otherwise StopIteration is raised.
---

# Python next() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#next)**
>
> Retrieve the next item from the iterator by calling its __next__() method. If default is given, it is returned if the iterator is exhausted, otherwise StopIteration is raised.

## Introduction

The `next()` function retrieves the next item from an iterator. If the iterator is exhausted, it raises a `StopIteration` exception.

You can also provide a default value to be returned if the iterator is exhausted, which prevents the `StopIteration` exception.

### Examples

**Using `next()` with an iterator:**

```python
my_list = [1, 2]
my_iter = iter(my_list)

print(next(my_iter))
print(next(my_iter))

try:
    print(next(my_iter))
except StopIteration:
    print("Iterator is exhausted")
```

```output
1
2
Iterator is exhausted
```

**Using `next()` with a default value:**

```python
my_iter = iter([1])
print(next(my_iter, "default"))
print(next(my_iter, "default"))
```

```output
1
default
```

More examples:

```python
i = iter([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
1
2
3
```

## Relevant links

- [Cheat Sheet: Control Flow (for loops)](/cheatsheet/control-flow)
- [Module: itertools](/modules/itertools-module)
- [iter()](/builtin/iter)
- [map()](/builtin/map)
- [filter()](/builtin/filter)
- [zip()](/builtin/zip)

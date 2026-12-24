---
title: Python hasattr() built-in function - Python Cheat Sheet
description: The arguments are an object and a string. The result is True if the string is the name of one of the object’s attributes, False if not. (This is implemented by calling getattr(object, name) and seeing whether it raises an AttributeError or not.)
---

# Python hasattr() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#hasattr)**
>
> The arguments are an object and a string. The result is True if the string is the name of one of the object’s attributes, False if not. (This is implemented by calling [getattr(object, name)](/builtin/getattr) and seeing whether it raises an AttributeError or not.)

## Introduction

The `hasattr()` function checks if an object has a given attribute. It takes the object and the attribute name (as a string) as arguments and returns `True` if the attribute exists, and `False` otherwise.

### Example

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Relevant links

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [OOP Basics](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

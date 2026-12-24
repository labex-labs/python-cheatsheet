---
title: Python repr() built-in function - Python Cheat Sheet
description: Return a string containing a printable representation of an object. For many types, this function makes an attempt to return a string that would yield an object with the same value when passed to eval(); otherwise, the representation is a string enclosed in angle brackets that contains the name of the type of the object together with additional information often including the name and address of the object. A class can control what this function returns for its instances by defining a __repr__() method.
---

# Python repr() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#repr)**
>
> Return a string containing a printable representation of an object. For many types, this function makes an attempt to return a string that would yield an object with the same value when passed to eval(); otherwise, the representation is a string enclosed in angle brackets that contains the name of the type of the object together with additional information often including the name and address of the object. A class can control what this function returns for its instances by defining a __repr__() method.

## Introduction

The `repr()` function returns a string containing a printable representation of an object. The goal of `repr()` is to be unambiguous. For many types, `repr()` returns a string that can be executed by [eval()](/builtin/eval) to create an identical object.

This is different from [str()](/builtin/str), which is intended to be human-readable.

### Example

```python
import datetime

# For a string, repr() adds quotes
print(repr("hello"))

# For a datetime object, it's unambiguous
now = datetime.datetime.now()
print(repr(now))

# You can define __repr__ for your own classes
class Person:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"Person(name='{self.name}')"

p = Person("John")
print(repr(p))
```

```output
'hello'
datetime.datetime(2023, 10, 27, 10, 0, 0, 123456)
Person(name='John')
```

## Relevant links

- [Cheat Sheet: OOP Basics](/cheatsheet/oop-basics)
- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [Cheat Sheet: String Formatting](/cheatsheet/string-formatting)
- [str()](/builtin/str)
- [ascii()](/builtin/ascii)
- [eval()](/builtin/eval)
- [format()](/builtin/format)

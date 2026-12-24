---
title: Python super() built-in function - Python Cheat Sheet
description: Return a proxy object that delegates method calls to a parent or sibling class of type. This is useful for accessing inherited methods that have been overridden in a class.
---

# Python super() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#super)**
>
> Return a proxy object that delegates method calls to a parent or sibling class of type. This is useful for accessing inherited methods that have been overridden in a class.

## Introduction

The `super()` function is used to call a method from a parent class. This is particularly useful in inheritance when you want to extend the functionality of a parent's method without completely overriding it.

### Example

```python
class Parent:
    def greet(self):
        print("Hello from Parent")

class Child(Parent):
    def greet(self):
        # Call the parent's greet method
        super().greet()
        print("Hello from Child")

c = Child()
c.greet()
```

```output
Hello from Parent
Hello from Child
```

## Relevant links

- [Cheat Sheet: OOP Basics](/cheatsheet/oop-basics)
- [Cheat Sheet: Decorators](/cheatsheet/decorators)
- [Cheat Sheet: Functions](/cheatsheet/functions)
- [object()](/builtin/object)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)
- [classmethod()](/builtin/classmethod)
- [staticmethod()](/builtin/staticmethod)
- [property()](/builtin/property)

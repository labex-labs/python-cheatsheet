---
title: Python locals() built-in function - Python Cheat Sheet
description: Update and return a dictionary representing the current local symbol table. Free variables are returned by locals() when it is called in function blocks, but not in class blocks. Note that at the module level, locals() and globals() are the same dictionary.
---

# Python locals() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#locals)**
>
> Update and return a dictionary representing the current local symbol table. Free variables are returned by locals() when it is called in function blocks, but not in class blocks. Note that at the module level, locals() and [globals()](/builtin/globals) are the same dictionary.

## Introduction

The `locals()` function returns a dictionary representing the current local symbol table. This includes all local variables, arguments, and other objects in the current scope.

It's a useful tool for inspecting the local namespace.

### Example

```python
def my_function(arg1, arg2):
    local_var = "I am local"
    print(locals())

my_function("hello", "world")
```

```output
{'arg1': 'hello', 'arg2': 'world', 'local_var': 'I am local'}
```

## Relevant links

- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [Cheat Sheet: Functions](/cheatsheet/functions)
- [Cheat Sheet: Dictionaries](/cheatsheet/dictionaries)
- [globals()](/builtin/globals)
- [dir()](/builtin/dir)

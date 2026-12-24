---
title: Python eval() built-in function - Python Cheat Sheet
description: The arguments are a string and optional globals and locals. If provided, globals must be a dictionary. If provided, locals can be any mapping object.
---

# Python eval() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#eval)**
>
> The arguments are a string and optional globals and locals. If provided, globals must be a dictionary. If provided, locals can be any mapping object.

## Introduction

The `eval()` function in Python is a built-in function that parses a string as a Python expression and evaluates it. It can be used to execute arbitrary Python code from a string, which can be both powerful and risky. It's often used in situations where you need to evaluate dynamically generated expressions, but it should be used with caution due to potential security vulnerabilities.

## Examples

```python
eval('1 + 4')
```

```output
5
```

```python
eval('print("Hello World!")')
```

```output
Hello World!
```

```python
x = 10
eval('x == 10')
```

```output
True
```

The `eval()` function can also be used with the [print()](/builtin/print) function to display output to the console.

## Relevant links

- [`compile()`](/builtin/compile)
- [`exec()`](/builtin/exec)
- [`globals()`](/builtin/globals)
- [`locals()`](/builtin/locals)
- [Debugging](/cheatsheet/debugging)

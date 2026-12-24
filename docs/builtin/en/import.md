---
title: Python __import__() built-in function - Python Cheat Sheet
description: This function is invoked by the import statement. It can be replaced [...] in order to change semantics of the import statement, but doing so is strongly discouraged as it is usually simpler to use import hooks [...]. Direct use of __import__() is also discouraged in favor of importlib.import_module().
---

# Python `__import__` built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#import__)**
>
> This function is invoked by the import statement. It can be replaced [...] in order to change semantics of the import statement, but doing so is strongly discouraged as it is usually simpler to use import hooks [...]. Direct use of __import__() is also discouraged in favor of importlib.import_module().

## Introduction

The `__import__()` function is the underlying function that is called by the `import` statement. While it's possible to use it directly, it's generally discouraged. For dynamically importing modules, the `importlib.import_module()` function is the recommended approach.

### Example

Here's how you could use `__import__()` to dynamically import the `math` module:

```python
# Dynamically import the 'math' module
math_module = __import__('math')

# Now you can use it like a regular import
print(math_module.sqrt(4))
```

```output
2.0
```

However, the recommended way using `importlib` is:

```python
import importlib

math_module = importlib.import_module('math')
print(math_module.sqrt(4))
```

```output
2.0
```

## Relevant links

- [importlib module](https://docs.python.org/3/library/importlib.html)
- [Packaging](/cheatsheet/packaging)
- [Python Projects with Poetry and VS Code (Part 1)](/blog/python-projects-with-poetry-and-vscode-part-1)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

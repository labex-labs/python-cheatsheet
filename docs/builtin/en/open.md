---
title: Python open() built-in function - Python Cheat Sheet
description: Open file and return a corresponding file object. If the file cannot be opened, an OSError is raised. See Reading and Writing Files for more examples of how to use this function.
---

# Python open() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#open)**
>
> Open file and return a corresponding file object. If the file cannot be opened, an OSError is raised. See [Reading and Writing Files](/cheatsheet/file-directory-path) for more examples of how to use this function.

## Introduction

The `open()` function in Python is used to open a file and returns a file object. It's the standard way to interact with files on your system. You can specify the mode for opening the file, such as read, write, or append.

## Examples

```python
# Opens a brand new file (in 'x' mode will throw if already exists)
spam = open('spam.txt', mode='x')
spam.write('My first line\n\n')
spam.close()
```

```python
# Appends to file and automatically closes afterward
with open('spam.txt', mode='a') as spam:
    spam.write('My second line')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
My first line

My second line
```

## Relevant links

- [Cheat Sheet: Reading and Writing Files](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: File & Directory Path](/cheatsheet/file-directory-path)
- [Cheat Sheet: Context Managers (with statement)](/cheatsheet/context-manager)
- [Blog: Pathlib Essentials](/blog/python-pathlib-essentials)
- [Module: os](/modules/os-module)
- [Module: pathlib](/modules/pathlib-module)

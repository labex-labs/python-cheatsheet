---
title: Python compile() built-in function - Python Cheat Sheet
description: Compile the source into a code or AST object. Code objects can be executed by exec() or eval(). source can either be a normal string, a byte string, or an AST object. Refer to the ast module documentation for information on how to work with AST objects.
---

# Python compile() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#compile)**
>
> Compile the source into a code or AST object. Code objects can be executed by [exec()](/builtin/exec) or [eval()](/builtin/eval). source can either be a normal string, a byte string, or an AST object. Refer to the ast module documentation for information on how to work with AST objects.

## Introduction

The `compile()` function in Python is a built-in function that is used to convert a string or an Abstract Syntax Tree (AST) object into a code object. This code object can then be executed by functions like [exec()](/builtin/exec) or [eval()](/builtin/eval).

## Example

Here's a basic example of how it works:

```python
code_string = """
def hello_world():
    print('Hello, world!')

hello_world()
"""

# Compile the string into a code object
# The mode 'exec' is used for a sequence of statements.
# The mode 'eval' is for a single expression.
# The mode 'single' is for a single interactive statement.
code_object = compile(code_string, '<string>', 'exec')

# Execute the code object
exec(code_object)
```

```output
Hello, world!
```

## Relevant links

- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [exec()](/builtin/exec)
- [eval()](/builtin/eval)
- [breakpoint()](/builtin/breakpoint)

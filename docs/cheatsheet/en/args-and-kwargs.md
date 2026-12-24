---
title: Python Args and Kwargs - Python Cheat Sheet
description: "Pass extra positional and keyword arguments to Python functions with *args and **kwargs. See how to unpack lists and dictionaries at the call site."
labUrl: https://labex.io/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet
---

# Python Args and Kwargs

> **[Python args and kwargs Made Easy](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` and `**kwargs` may seem scary, but the truth is that they are not that difficult to grasp and have the power to grant your functions with lots of flexibility.

## Args and Kwargs

`*args` and `**kwargs` allow you to pass an undefined number of arguments and keywords when calling a function.

```python
# Define a function that accepts any number of positional and keyword arguments
def some_function(*args, **kwargs):
    pass

# Call with any number of positional arguments
some_function(arg1, arg2, arg3)

# Call with any number of keyword arguments
some_function(key1=arg1, key2=arg2, key3=arg3)

# Call with both positional and keyword arguments
some_function(arg, key1=arg1)

# Or call with no arguments at all
some_function()
```

> **Python conventions**
>
> The words `*args` and `**kwargs` are conventions. They are not imposed by the interpreter, but considered good practice by the Python community.

## args

You can access the _arguments_ through the `args` variable:

```python
# *args collects positional arguments into a tuple
def some_function(*args):
    print(f'Arguments passed: {args} as {type(args)}')

# Pass multiple arguments - they'll be collected into args tuple
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passed: ('arg1', 'arg2', 'arg3') as <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
What data type does `*args` collect arguments into?

- [ ] A list
- [x] A tuple
- [ ] A dictionary
- [ ] A set

The `*args` parameter collects positional arguments into a tuple. This allows a function to accept any number of positional arguments.
:::

## kwargs

Keywords are accessed through the `kwargs` variable:

```python
# **kwargs collects keyword arguments into a dictionary
def some_function(**kwargs):
    print(f'keywords: {kwargs} as {type(kwargs)}')

# Pass keyword arguments - they'll be collected into kwargs dict
some_function(key1='arg1', key2='arg2')
```

```output
keywords: {'key1': 'arg1', 'key2': 'arg2'} as <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
What data type does `**kwargs` collect arguments into?

- [ ] A list
- [ ] A tuple
- [x] A dictionary
- [ ] A set

The `**kwargs` parameter collects keyword arguments into a dictionary. This allows a function to accept any number of keyword arguments.
:::

## Unpack arguments at the call site

`*` expands an iterable into positional arguments. `**` passes a mapping as keyword arguments. Passing the same parameter twice raises `TypeError`.

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## Relevant links

- [Functions](/cheatsheet/functions)
- [Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

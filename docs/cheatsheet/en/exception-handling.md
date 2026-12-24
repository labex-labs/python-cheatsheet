---
title: Python Exception Handling - Python Cheat Sheet
description: "Handle Python errors with try, except and finally. Catch specific exceptions, group related errors and run cleanup code."
labUrl: https://labex.io/labs/python-python-exception-handling-633656?course=python-cheatsheet
---

# Python Exception Handling

> **[Exception handling](https://en.wikipedia.org/wiki/Exception_handling)**
>
> In computing and computer programming, exception handling is the process of responding to the occurrence of exceptions – anomalous or exceptional conditions requiring special processing.

Python has many [built-in exceptions](https://docs.python.org/3/library/exceptions.html) that are raised when a program encounters an error, and most external libraries, like the popular [Requests](https://requests.readthedocs.io/en/latest), include his own [custom exceptions](https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions) that we will need to deal to.

## Basic exception handling

You can't divide by zero, that is a mathematical true, and if you try to do it in Python, the interpreter will raise the built-in exception [ZeroDivisionError](https://docs.python.org/3/library/exceptions.html#ZeroDivisionError):

```python
def divide(dividend , divisor):
    print(dividend / divisor)

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ZeroDivisionError: division by zero
```

Let's say we don't want our program to stop its execution or show the user an output he will not understand. Say we want to print a useful and clear message, then we need to **_handle_** the exception with the `try` and `except` keywords:

```python
# try-except: handle exceptions gracefully
def divide(dividend , divisor):
    try:  # Try to execute this code
        print(dividend / divisor)
    except ZeroDivisionError:  # Catch specific exception type
        print('You can not divide by 0')

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
```

:::quiz cheatsheet-exception-handling-1
What keywords are used to handle exceptions in Python?

- [x] `try` and `except`
- [ ] `catch` and `handle`
- [ ] `error` and `rescue`
- [ ] `if` and `else`

Python uses `try` to mark code that might raise an exception, and `except` to handle specific exceptions that occur.
:::

## Handling Multiple exceptions using one exception block

You can also handle multiple exceptions in one line like the following without the need to create multiple exception blocks.

```python
# Handle multiple exceptions in one except block
def divide(dividend , divisor):
    try:
        if (dividend == 10):
          var = 'str' + 1  # This will raise TypeError
        else:
          print(dividend / divisor)
    except (ZeroDivisionError, TypeError) as error:  # Catch multiple exception types
        print(error)  # Print the error message

divide(dividend=20, divisor=5)
```

```output
4
```

```python
divide(dividend=10, divisor=5)
```

```output
can only concatenate str (not "int") to str
```

```python
divide(dividend=10, divisor=0)
```

```output
division by zero
```

:::quiz cheatsheet-exception-handling-2
Can you handle multiple exception types in a single `except` block?

- [ ] No, you must use separate `except` blocks for each exception type
- [x] Yes, by putting them in a tuple like `except (Exception1, Exception2)`
- [ ] Yes, but only if they are related
- [ ] No, Python doesn't support this

You can handle multiple exception types in one `except` block by putting them in a tuple: `except (ZeroDivisionError, TypeError) as error:`
:::

## Finally code in exception handling

The code inside the `finally` section is always executed, no matter if an exception has been raised or not:

```python
# finally block: always executes regardless of exceptions
def divide(dividend , divisor):
    try:
        print(dividend / divisor)
    except ZeroDivisionError:
        print('You can not divide by 0')
    finally:  # Always executes, even if exception occurs
        print('Execution finished')

divide(dividend=10, divisor=5)
```

```output
2.0
Execution finished
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
Execution finished
```

:::quiz cheatsheet-exception-handling-3
When does the `finally` block execute?

- [ ] Only when an exception occurs
- [ ] Only when no exception occurs
- [x] Always, regardless of whether an exception occurred or not
- [ ] Never

The `finally` block always executes, whether an exception occurred or not. It's useful for cleanup code that must run regardless of the outcome.
:::

## Custom Exceptions

Custom exceptions initialize by creating a `class` that inherits from the base `Exception` class of Python, and are raised using the `raise` keyword:

```python
# Custom exception: create by inheriting from Exception class
class MyCustomException(Exception):
    pass

raise MyCustomException  # Raise the custom exception
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException
```

To declare a custom exception message, you can pass it as a parameter:

```python
class MyCustomException(Exception):
    pass

raise MyCustomException('A custom message for my custom exception')
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException: A custom message for my custom exception
```

Handling a custom exception is the same as any other:

```python
try:
    raise MyCustomException('A custom message for my custom exception')
except MyCustomException:
    print('My custom exception was raised')
```

```output
My custom exception was raised
```

:::quiz cheatsheet-exception-handling-4
How do you create a custom exception in Python?

- [x] Create a class that inherits from the `Exception` class
- [ ] Use the `@exception` decorator
- [ ] Call `Exception.create()`
- [ ] Import it from a special module

Custom exceptions are created by defining a class that inherits from the base `Exception` class. You can then raise and handle them just like built-in exceptions.
:::

## Relevant links

- [Control Flow](/cheatsheet/control-flow)
- [breakpoint()](/builtin/breakpoint)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)

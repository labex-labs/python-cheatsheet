---
title: Python Functions - Python Cheat Sheet
description: "Define Python functions with def, pass positional and keyword arguments, and return a result. See how local scope, global names and lambdas work."
labUrl: https://labex.io/labs/python-python-functions-633658?course=python-cheatsheet
---

# Python Functions

> **[Programming Functions](https://en.wikiversity.org/wiki/Programming_Fundamentals/Functions)**
>
> A function is a block of organized code that is used to perform a single task. They provide better modularity for your application and reuse-ability.

## Function Arguments

A function can take `arguments` and `return values`:

In the following example, the function **say_hello** receives the argument "name" and prints a greeting:

```python
# Define a function that takes one argument
def say_hello(name):
   print(f'Hello {name}')

# Call the function with a string argument
say_hello('Carlos')
```

```output
Hello Carlos
```

```python
say_hello('Wanda')
```

```output
Hello Wanda
```

```python
say_hello('Rose')
```

```output
Hello Rose
```

## Keyword Arguments

To improve code readability, we should be as explicit as possible. We can achieve this in our functions by using `Keyword Arguments`:

```python
# Function with multiple parameters
def say_hi(name, greeting):
   print(f"{greeting} {name}")

# Positional arguments: order matters
say_hi('John', 'Hello')
```

```output
Hello John
```

```python
# Keyword arguments: order doesn't matter, more readable
say_hi(name='Anna', greeting='Hi')
```

```output
Hi Anna
```

:::quiz cheatsheet-functions-1
What is the main advantage of using keyword arguments in Python functions?

- [ ] They execute faster
- [ ] They use less memory
- [x] They improve code readability and order doesn't matter
- [ ] They prevent errors

Keyword arguments improve code readability by making it clear what each argument represents, and they allow you to pass arguments in any order.
:::

## Return Values

When creating a function using the `def` statement, you can specify what the return value should be with a `return` statement. A return statement consists of the following:

- The `return` keyword.

- The value or expression that the function should return.

```python
# Function that returns a value using return statement
def sum_two_numbers(number_1, number_2):
   return number_1 + number_2

# Call function and store the returned value
result = sum_two_numbers(7, 8)
print(result)
```

```output
15
```

:::quiz cheatsheet-functions-2
What keyword is used to return a value from a function in Python?

- [x] `return`
- [ ] `output`
- [ ] `yield`
- [ ] `exit`

The `return` keyword is used to return a value from a function. If no return statement is used, the function returns `None`.
:::

## Local and Global Scope

- Code in the global scope cannot use any local variables.

- However, a local scope can access global variables.

- Code in a function’s local scope cannot use variables in any other local scope.

- You can use the same name for different variables if they are in different scopes. That is, there can be a local variable named spam and a global variable also named spam.

```python
# Global variable: accessible everywhere
global_variable = 'I am available everywhere'

def some_function():
    print(global_variable)  # Can access global variable
    # Local variable: only exists within this function
    local_variable = "only available within this function"
    print(local_variable)

# This will raise NameError: local_variable doesn't exist in global scope
print(local_variable)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 10, in <module>
NameError: name 'local_variable' is not defined
```

## The global Statement

If you need to modify a global variable from within a function, use the global statement:

```python
# Use 'global' keyword to modify global variable from inside function
def spam():
    global eggs  # Declare that we're modifying the global variable
    eggs = 'spam'  # This changes the global variable

eggs = 'global'
spam()  # Function modifies global variable
print(eggs)  # Prints 'spam', not 'global'
```

```output
spam
```

:::quiz cheatsheet-functions-3
What keyword must you use inside a function to modify a global variable?

- [ ] `nonlocal`
- [x] `global`
- [ ] `extern`
- [ ] No keyword needed

The `global` keyword must be used inside a function to modify a global variable. Without it, Python will create a local variable instead.
:::

There are four rules to tell whether a variable is in a local scope or global scope:

1. If a variable is being used in the global scope (that is, outside all functions), then it is always a global variable.

1. If there is a global statement for that variable in a function, it is a global variable.

1. Otherwise, if the variable is used in an assignment statement in the function, it is a local variable.

1. But if the variable is not used in an assignment statement, it is a global variable.

## Lambda Functions

In Python, a lambda function is a single-line, anonymous function, which can have any number of arguments, but it can only have one expression.

> **From the [Python 3 Tutorial](https://docs.python.org/3/library/ast.html?highlight=lambda#function-and-class-definitions)**
>
> lambda is a minimal function definition that can be used inside an expression. Unlike FunctionDef, body holds a single node.

> **Single line expression**
>
> Lambda functions can only evaluate an expression, like a single line of code.

This function:

```python
# Regular function definition
def add(x, y):
    return x + y

add(5, 3)
```

```output
8
```

Is equivalent to the _lambda_ function:

```python
# Lambda function: anonymous function defined in one line
# Syntax: lambda arguments: expression
add = lambda x, y: x + y
add(5, 3)
```

```output
8
```

:::quiz cheatsheet-functions-4
What is a lambda function in Python?

- [ ] A function that can only be called once
- [ ] A function that takes no arguments
- [ ] A function that returns multiple values
- [x] A single-line anonymous function that can have any number of arguments but only one expression

A lambda function is an anonymous, single-line function defined using the `lambda` keyword. It can take any number of arguments but can only contain a single expression.
:::

Like regular nested functions, lambdas also work as lexical closures:

```python
# Lambda closure: lambda function that captures variable from outer scope
def make_adder(n):
    return lambda x: x + n  # Lambda captures 'n' from outer function

# Create functions that add different amounts
plus_3 = make_adder(3)  # Returns lambda that adds 3
plus_5 = make_adder(5)  # Returns lambda that adds 5

plus_3(4)  # Returns 4 + 3 = 7
```

```output
7
```

```python
plus_5(4)
```

```output
9
```

:::quiz cheatsheet-functions-5
What does a lambda closure allow you to do?

- [x] Capture variables from the outer scope
- [ ] Modify global variables without the global keyword
- [ ] Return multiple values
- [ ] Execute code asynchronously

Lambda closures allow lambda functions to capture and use variables from their enclosing scope, similar to regular nested functions.
:::

## Relevant links

- [\*args and \*\*kwargs explained](/blog/python-easy-args-kwargs)
- [Args and Kwargs](/cheatsheet/args-and-kwargs)
- [Decorators](/cheatsheet/decorators)
- [Control Flow](/cheatsheet/control-flow)
- [Basics](/cheatsheet/basics)
- [Built-in Functions](/cheatsheet/built-in-functions)

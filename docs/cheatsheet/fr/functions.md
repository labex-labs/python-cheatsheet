---
title: 'Fonctions Python - Aide-mémoire Python'
description: 'En Python, une fonction est un bloc de code organisé utilisé pour effectuer une tâche unique.'
labUrl: 'https://labex.io/fr/labs/python-python-functions-633658?course=python-cheatsheet'
---

# Fonctions Python

> **[Programming Functions](https://en.wikiversity.org/wiki/Programming_Fundamentals/Functions)**
>
> Une fonction est un bloc de code organisé utilisé pour effectuer une seule tâche. Elles offrent une meilleure modularité pour votre application et une réutilisabilité.

## Arguments de Fonction

Une fonction peut prendre des `arguments` et `retourner des valeurs` :

Dans l'exemple suivant, la fonction **say_hello** reçoit l'argument "name" et affiche une salutation :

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

## Arguments Nommés (Keyword Arguments)

Pour améliorer la lisibilité du code, nous devons être aussi explicites que possible. Nous pouvons y parvenir dans nos fonctions en utilisant des `Keyword Arguments` :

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

## Valeurs de Retour (Return Values)

Lors de la création d'une fonction à l'aide de l'instruction `def`, vous pouvez spécifier quelle doit être la valeur de retour avec une instruction `return`. Une instruction de retour se compose de ce qui suit :

- Le mot-clé `return`.

- La valeur ou l'expression que la fonction doit retourner.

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

## Portée Locale et Globale (Local and Global Scope)

- Le code dans la portée globale ne peut utiliser aucune variable locale.

- Cependant, une portée locale peut accéder aux variables globales.

- Le code dans la portée locale d'une fonction ne peut pas utiliser de variables dans toute autre portée locale.

- Vous pouvez utiliser le même nom pour différentes variables si elles se trouvent dans des portées différentes. C'est-à-dire qu'il peut y avoir une variable locale nommée spam et une variable globale également nommée spam.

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

## L'instruction global

Si vous devez modifier une variable globale depuis l'intérieur d'une fonction, utilisez l'instruction global :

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

Il y a quatre règles pour déterminer si une variable est dans une portée locale ou globale :

1. Si une variable est utilisée dans la portée globale (c'est-à-dire en dehors de toutes les fonctions), alors c'est toujours une variable globale.

1. S'il existe une instruction global pour cette variable dans une fonction, c'est une variable globale.

1. Sinon, si la variable est utilisée dans une instruction d'affectation dans la fonction, c'est une variable locale.

1. Mais si la variable n'est pas utilisée dans une instruction d'affectation, c'est une variable globale.

## Fonctions Lambda

En Python, une fonction lambda est une fonction anonyme sur une seule ligne, qui peut avoir n'importe quel nombre d'arguments, mais ne peut avoir qu'une seule expression.

> **From the [Python 3 Tutorial](https://docs.python.org/3/library/ast.html?highlight=lambda#function-and-class-definitions)**
>
> lambda is a minimal function definition that can be used inside an expression. Unlike FunctionDef, body holds a single node.

> **Single line expression**
>
> Lambda functions can only evaluate an expression, like a single line of code.

Cette fonction :

```python
# Regular function definition
def add(x, y):
    return x + y

add(5, 3)
```

```output
8
```

Est équivalente à la fonction _lambda_ :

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

Comme les fonctions imbriquées régulières, les lambdas fonctionnent également comme des fermetures lexicales (lexical closures) :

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

## Liens pertinents

- [\*args and \*\*kwargs explained](/blog/python-easy-args-kwargs)
- [Args and Kwargs](/cheatsheet/args-and-kwargs)
- [Decorators](/cheatsheet/decorators)
- [Control Flow](/cheatsheet/control-flow)
- [Basics](/cheatsheet/basics)
- [Built-in Functions](/cheatsheet/built-in-functions)

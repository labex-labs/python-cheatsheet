---
title: 'Python Args und Kwargs – Python Spickzettel'
description: 'Args und Kwargs wirken einschüchternd, sind aber leicht zu verstehen und verleihen Ihren Funktionen Flexibilität und Lesbarkeit.'
labUrl: 'https://labex.io/de/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Python Args und Kwargs

> **[Python args und kwargs leicht gemacht](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` und `**kwargs` mögen beängstigend erscheinen, aber die Wahrheit ist, dass sie nicht so schwer zu verstehen sind und die Macht haben, Ihren Funktionen viel Flexibilität zu verleihen.

## Args und Kwargs

`*args` und `**kwargs` ermöglichen es Ihnen, eine undefinierte Anzahl von Argumenten und Schlüsselwörtern zu übergeben, wenn Sie eine Funktion aufrufen.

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

> **Python-Konventionen**
>
> Die Wörter `*args` und `**kwargs` sind Konventionen. Sie werden nicht vom Interpreter erzwungen, gelten aber in der Python-Community als gute Praxis.

## args

Sie können auf die _Argumente_ über die Variable `args` zugreifen:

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
In welchen Datentyp sammelt `*args` Argumente?

- [ ] Eine Liste
- [x] Ein Tupel
- [ ] Ein Dictionary
- [ ] Eine Menge

Der Parameter `*args` sammelt positionelle Argumente in einem Tupel. Dies ermöglicht es einer Funktion, eine beliebige Anzahl positioneller Argumente anzunehmen.
:::

## kwargs

Schlüsselwörter werden über die Variable `kwargs` aufgerufen:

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
In welchen Datentyp sammelt `**kwargs` Argumente?

- [ ] Eine Liste
- [ ] Ein Tupel
- [x] Ein Dictionary
- [ ] Eine Menge

Der Parameter `**kwargs` sammelt Schlüsselwortargumente in einem Dictionary. Dies ermöglicht es einer Funktion, eine beliebige Anzahl von Schlüsselwortargumenten anzunehmen.
:::

## Argumente beim Aufruf entpacken

`*` entpackt ein iterierbares Objekt in Positionsargumente, `**` ein Mapping in Schlüsselwortargumente. Eine doppelte Zuweisung an denselben Parameter löst einen `TypeError` aus.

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

## Relevante Links

- [Funktionen](/cheatsheet/functions)
- [Listen und Tupel](/cheatsheet/lists-and-tuples)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

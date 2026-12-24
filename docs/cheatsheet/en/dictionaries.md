---
title: Python Dictionaries - Python Cheat Sheet
description: "Create a Python dictionary, look up a key with get(), update values and iterate over keys, values or pairs. Compare common dictionary operations."
labUrl: https://labex.io/labs/python-python-dictionaries-633655?course=python-cheatsheet
---

# Python Dictionaries

A dictionary maps unique keys to values. Python 3.7 and later guarantee that iterating over a dictionary visits keys in insertion order.

> **From the Python 3 [documentation](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)**
>
> The main operations on a dictionary are storing a value with some key and extracting the value given the key. It is also possible to delete a key:value pair with `del`.

Example Dictionary:

```python
# Dictionary: collection of key-value pairs
my_cat = {
    'size': 'fat',          # key: 'size', value: 'fat'
    'color': 'gray',         # key: 'color', value: 'gray'
    'disposition': 'loud'    # key: 'disposition', value: 'loud'
}
```

## Set key, value using subscript operator `[]`

```python
# Add or update dictionary entry using subscript operator
my_cat = {
 'size': 'fat',
 'color': 'gray',
 'disposition': 'loud',
}
my_cat['age_years'] = 2  # Add new key-value pair
print(my_cat)
```

```output
{'size': 'fat', 'color': 'gray', 'disposition': 'loud', 'age_years': 2}
```

## Get value using subscript operator `[]`

In case the key is not present in dictionary [`KeyError`](https://docs.python.org/3/library/exceptions.html#KeyError) is raised.

```python
my_cat = {
 'size': 'fat',
 'color': 'gray',
 'disposition': 'loud',
}
print(my_cat['size'])
```

```output
fat
```

```python
print(my_cat['eye_color'])
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 'eye_color'
```

## values()

The `values()` method gets the **values** of the dictionary:

```python
# Iterate over dictionary values using .values() method
pet = {'color': 'red', 'age': 42}
for value in pet.values():  # Loop through all values
    print(value)
```

```output
red
42
```

## keys()

The `keys()` method gets the **keys** of the dictionary:

```python
# Iterate over dictionary keys using .keys() method
pet = {'color': 'red', 'age': 42}
for key in pet.keys():  # Loop through all keys
    print(key)
```

```output
color
age
```

There is no need to use **.keys()** since by default you will loop through keys:

```python
# Iterating over dictionary directly loops through keys (default behavior)
pet = {'color': 'red', 'age': 42}
for key in pet:  # Equivalent to for key in pet.keys()
    print(key)
```

```output
color
age
```

## items()

The `items()` method gets the **items** of a dictionary and returns them as a [Tuple](/cheatsheet/lists-and-tuples#the-tuple-data-type):

```python
pet = {'color': 'red', 'age': 42}
for item in pet.items():
    print(item)
```

```output
('color', 'red')
('age', 42)
```

Using the `keys()`, `values()`, and `items()` methods, a for loop can iterate over the keys, values, or key-value pairs in a dictionary, respectively.

```python
# Iterate over key-value pairs using .items() method
pet = {'color': 'red', 'age': 42}
for key, value in pet.items():  # Unpack tuple into key and value
    print(f'Key: {key} Value: {value}')
```

```output
Key: color Value: red
Key: age Value: 42
```

## get()

The `get()` method returns the value of an item with the given key. If the key doesn't exist, it returns `None`:

```python
# .get() method: safely retrieve value, returns None if key doesn't exist
wife = {'name': 'Rose', 'age': 33}

f'My wife name is {wife.get("name")}'  # Returns 'Rose'
```

```output
'My wife name is Rose'
```

```python
f'She is {wife.get("age")} years old.'
```

```output
'She is 33 years old.'
```

```python
f'She is deeply in love with {wife.get("husband")}'
```

```output
'She is deeply in love with None'
```

You can also change the default `None` value to one of your choice:

```python
wife = {'name': 'Rose', 'age': 33}

f'She is deeply in love with {wife.get("husband", "lover")}'
```

```output
'She is deeply in love with lover'
```

## Adding items with setdefault()

It's possible to add an item to a dictionary in this way:

```python
wife = {'name': 'Rose', 'age': 33}
if 'has_hair' not in wife:
    wife['has_hair'] = True
```

Using the `setdefault` method, we can make the same code more short:

```python
wife = {'name': 'Rose', 'age': 33}
wife.setdefault('has_hair', True)
wife
```

```output
{'name': 'Rose', 'age': 33, 'has_hair': True}
```

## Removing Items

### pop()

The `pop()` method removes and returns an item based on a given key.

```python
wife = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
wife.pop('age')
```

```output
33
```

```python
wife
```

```output
{'name': 'Rose', 'hair': 'brown'}
```

:::quiz cheatsheet-dictionaries-1
What does `pop()` do when called on a dictionary?

- [ ] Only removes the key-value pair
- [x] Removes and returns the value for the specified key
- [ ] Only returns the value without removing it
- [ ] Removes all items from the dictionary

The `pop()` method removes the key-value pair for the specified key and returns the value. If the key doesn't exist, it raises a `KeyError` (unless you provide a default value).
:::

### popitem()

The `popitem()` method removes the last item in a dictionary and returns it.

```python
wife = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
wife.popitem()
```

```output
('hair', 'brown')
```

```python
wife
```

```output
{'name': 'Rose', 'age': 33}
```

### del

The `del` method removes an item based on a given key.

```python
wife = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
del wife['age']
wife
```

```output
{'name': 'Rose', 'hair': 'brown'}
```

### clear()

The`clear()` method removes all the items in a dictionary.

```python
wife = {'name': 'Rose', 'age': 33, 'hair': 'brown'}
wife.clear()
wife
```

```output
{}
```

## Checking keys in a Dictionary

```python
person = {'name': 'Rose', 'age': 33}

'name' in person.keys()
```

```output
True
```

```python
'height' in person.keys()
```

```output
False
```

```python
'skin' in person # You can omit keys()
```

```output
False
```

## Checking values in a Dictionary

```python
person = {'name': 'Rose', 'age': 33}

'Rose' in person.values()
```

```output
True
```

```python
33 in person.values()
```

```output
True
```

## Pretty Printing

```python
import pprint

wife = {'name': 'Rose', 'age': 33, 'has_hair': True, 'hair_color': 'brown', 'height': 1.6, 'eye_color': 'brown'}
pprint.pprint(wife)
```

```output
{'age': 33,
 'eye_color': 'brown',
 'hair_color': 'brown',
 'has_hair': True,
 'height': 1.6,
 'name': 'Rose'}
```

## Merge two dictionaries

For Python 3.5+:

Note: The unpacking syntax works in Python 3.5+, while the displayed dictionary order is guaranteed in Python 3.7+.

```python
dict_a = {'a': 1, 'b': 2}
dict_b = {'b': 3, 'c': 4}
dict_c = {**dict_b, **dict_a}
dict_c
```

```output
{'b': 2, 'c': 4, 'a': 1}
```

:::quiz cheatsheet-dictionaries-2
When merging two dictionaries using `{**dict_b, **dict_a}`, what happens if both dictionaries have the same key?

- [ ] The value from `dict_b` overwrites the value from `dict_a`
- [x] The value from `dict_a` overwrites the value from `dict_b`
- [ ] Both values are kept in a list
- [ ] An error is raised

When merging dictionaries with the `**` unpacking operator, if both dictionaries have the same key, the value from the dictionary that comes later (in this case `dict_a`) overwrites the value from the earlier dictionary.
:::

## Relevant links

- [Python Data Types Blog Post](/blog/python-data-types)
- [Python \*args and \*\*kwargs Made Easy](/blog/python-easy-args-kwargs)
- [Comprehensions](/cheatsheet/comprehensions)
- [Args and Kwargs](/cheatsheet/args-and-kwargs)
- [Python Comprehensions Step-by-Step](/blog/python-comprehensions-step-by-step)
- [dict()](/builtin/dict)
- [len()](/builtin/len)
- [iter()](/builtin/iter)
- [zip()](/builtin/zip)

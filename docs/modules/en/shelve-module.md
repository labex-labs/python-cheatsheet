---
title: Python Shelve Module - Python Cheat Sheet
description: A “shelf” is a persistent, dictionary-like object. in a shelf can be essentially arbitrary Python objects — anything that the pickle module can handle.
---

# Python Shelve Module

> **From the [Python 3 documentation](https://docs.python.org/3/library/shelve.html)**
>
> A “shelf” is a persistent, dictionary-like object. The difference with “dbm” databases is that the values (not the keys!) in a shelf can be essentially arbitrary Python objects — anything that the pickle module can handle. This includes most class instances, recursive data types, and objects containing lots of shared sub-objects. The keys are ordinary strings.

## Save variables

```python
import shelve

wife = ['Pretty', 'Lovely', 'Nice']
# Open shelf file and save data
with shelve.open('mydata') as shelf_file:
    shelf_file['wife'] = wife
```

## Open and read variables

```python
# Open shelf file and read data
with shelve.open('mydata') as shelf_file:
    print(type(shelf_file))
    # Access stored value by key
    print(shelf_file['wife'])
```

```output
<class 'shelve.DbfilenameShelf'>
['Pretty', 'Lovely', 'Nice']
```

Just like dictionaries, `shelf` values have `keys()` and `values()` methods that will return list-like values of the keys and values in the shelf. Since these methods return list-like values instead of true lists, you should pass them to the `list()` function to get them in list form.

```python
# Access all keys and values in shelf
with shelve.open('mydata') as shelf_file:
    print(list(shelf_file.keys()))
    print(list(shelf_file.values()))
```

```output
['wife']
[['Pretty', 'Lovely', 'Nice']]
```

## Relevant links

- [Cheat Sheet: Reading and Writing Files](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: Dictionaries](/cheatsheet/dictionaries)
- [Cheat Sheet: Context Managers](/cheatsheet/context-manager)
- [open()](/builtin/open)
- [dict()](/builtin/dict)

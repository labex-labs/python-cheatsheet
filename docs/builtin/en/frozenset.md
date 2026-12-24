---
title: Python frozenset() built-in function - Python Cheat Sheet
description: Return a new frozenset object, optionally with elements taken from iterable. frozenset is a built-in class. See frozenset and Set Types — set, frozenset for documentation about this class.
---

# Python frozenset() built-in function

> **From the [Python 3 documentation](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Return a new frozenset object, optionally with elements taken from iterable. [frozenset](/builtin/frozenset) is a built-in class. See [frozenset](/builtin/frozenset) and Set Types — [set](/builtin/set), [frozenset](/builtin/frozenset) for documentation about this class.

## Introduction

The `frozenset()` function in Python is a built-in function that creates an immutable, hashable set from an iterable. Unlike a regular `set`, a `frozenset` cannot be modified after its creation, which means you cannot add or remove elements. This immutability makes it suitable for use as a dictionary key or as an element in another set.

## Examples

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Relevant links

- [`set()`](/builtin/set)
- [Sets](/cheatsheet/sets)
- [Python Sets: What, Why, and How](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

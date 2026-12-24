---
title: Python Sets - Python Cheat Sheet
description: "Remove duplicates and test membership with Python sets. Compare union, intersection, difference and symmetric difference with examples."
labUrl: https://labex.io/labs/python-python-sets-633665?course=python-cheatsheet
---

# Python Sets

Use `set(items)` to remove duplicates or `value in items` to check membership. Create an empty set with `set()`. Empty braces `{}` create a [dictionary](/cheatsheet/dictionaries).

> **From the Python 3 [documentation](https://docs.python.org/3/tutorial/datastructures.html#sets)**
>
> A set is an unordered collection with no duplicate elements. Basic uses include membership testing and eliminating duplicate entries.

## Initializing a set

There are two ways to create sets: using curly braces `{}` and the built-in function `set()`

> **Empty Sets**
>
> When creating set, be sure to not use empty curly braces `{}` or you will get an empty dictionary instead.

```python
# Create set using curly braces or set() function
s = {1, 2, 3}  # Using curly braces
s = set([1, 2, 3])  # Using set() constructor

# Warning: empty {} creates a dictionary, not a set
s = {}  # this will create a dictionary instead of a set
type(s)  # Returns <class 'dict'>
```

```output
<class 'dict'>
```

## Unordered collections of unique elements

A set automatically removes all the duplicate values.

```python
# Sets automatically remove duplicates
s = {1, 2, 3, 2, 3, 4}  # Duplicates are removed
s  # Returns {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
What happens when you create a set with duplicate values?

- [x] Duplicates are automatically removed
- [ ] An error is raised
- [ ] The set keeps all duplicates
- [ ] Only the first occurrence is kept

Sets automatically remove duplicate values. A set is an unordered collection with no duplicate elements.
:::

And as an unordered data type, they can't be indexed.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add and update

Using the `add()` method we can add a single element to the set.

```python
# add() method: add a single element to the set
s = {1, 2, 3}
s.add(4)  # Add element 4
s
```

```output
{1, 2, 3, 4}
```

And with `update()`, multiple ones:

```python
# update() method: add multiple elements from an iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Add multiple elements (duplicates ignored)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove and discard

Both methods will remove an element from the set, but `remove()` will raise a `key error` if the value doesn't exist.

```python
# remove() method: remove element, raises KeyError if not found
s = {1, 2, 3}
s.remove(3)  # Remove element 3
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` won't raise any errors.

```python
# discard() method: remove element, no error if not found
s = {1, 2, 3}
s.discard(3)  # Remove element 3 (safe, no error if missing)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
What is the difference between `remove()` and `discard()` methods for sets?

- [ ] `remove()` removes one element, `discard()` removes all
- [ ] There is no difference
- [x] `remove()` raises an error if element doesn't exist, `discard()` does not
- [ ] `remove()` is faster

Both methods remove an element from a set, but `remove()` raises a `KeyError` if the element doesn't exist, while `discard()` does nothing if the element is missing.
:::

## set union

`union()` or `|` will create a new set with all the elements from the sets provided.

```python
# union(): combine all elements from multiple sets (no duplicates)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # or 's1 | s2' - returns {1, 2, 3, 4, 5}
```

```output
{1, 2, 3, 4, 5}
```

## set intersection

`intersection()` or `&` will return a set with only the elements that are common to all of them.

```python
# intersection(): return elements common to all sets
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # or 's1 & s2 & s3' - returns {3}
```

```output
{3}
```

:::quiz cheatsheet-sets-3
What does `intersection()` return for sets?

- [ ] All elements from all sets
- [x] Only elements that are common to all sets
- [ ] Elements in the first set but not in others
- [ ] Elements in either set but not both

The `intersection()` method returns a set containing only elements that are present in all the sets being compared.
:::

## set difference

`difference()` or `-` will return only the elements that are unique to the first set (invoked set).

```python
# difference(): return elements in first set but not in others
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # or 's1 - s2' - returns {1}
```

```output
{1}
```

```python
s2.difference(s1) # or 's2 - s1'
```

```output
{4}
```

## set symmetric_difference

`symmetric_difference()` or `^` will return all the elements that are not common between them.

```python
# symmetric_difference(): return elements in either set, but not both
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # or 's1 ^ s2' - returns {1, 4}
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
What does `symmetric_difference()` return for two sets?

- [ ] All elements from both sets
- [ ] Only elements common to both sets
- [ ] Elements in the first set but not in the second
- [x] Elements in either set, but not in both

The `symmetric_difference()` method returns a set containing elements that are in either set, but not in both sets.
:::

## Repeated membership tests

Build the lookup set once. Filter the original list to keep its order and repeated values.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Relevant links

- [Data Types](/cheatsheet/basics#data-types)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)

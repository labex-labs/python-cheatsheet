---
title: Python Math Module - Python Cheat Sheet
description: The math module provides mathematical functions such as sqrt, ceil, floor, pi, and isclose.
---

# Python Math Module

The `math` module provides mathematical functions such as `sqrt`, `ceil`, `floor`, `pi`, and `isclose`.

```python
import math
```

The functions in `math` work with regular numbers and return `int` or `float` values. For lists of numbers, see the [statistics](/modules/statistics-module) module.

## Basic functions

```python
import math

print(math.sqrt(81))
print(math.ceil(3.2))
print(math.floor(3.8))
```

```output
9.0
4
3
```

## Constants

The module also exposes useful mathematical constants.

```python
import math

print(math.pi)
print(math.e)
```

```output
3.141592653589793
2.718281828459045
```

## Comparing floating-point numbers

`isclose` is safer than checking floats with `==`.

```python
import math

result = 0.1 + 0.2
print(result == 0.3)
print(math.isclose(result, 0.3))
```

```output
False
True
```

## Trigonometry

Angles are measured in radians. Use `radians()` when you have degrees.

```python
import math

angle = math.radians(90)
print(math.sin(angle))
```

```output
1.0
```

## Greatest common divisor

`gcd` is useful when simplifying ratios.

```python
import math

print(math.gcd(12, 18))
```

```output
6
```

## Relevant links

- [Module: statistics](/modules/statistics-module)
- [Cheat Sheet: Basics](/cheatsheet/basics)
- [round()](/builtin/round)

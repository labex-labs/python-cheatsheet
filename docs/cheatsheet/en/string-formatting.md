---
title: Python String Formatting - Python Cheat Sheet
description: "Format Python strings with f-strings, str.format(), % and templates. Look up number formatting syntax and compare the resulting text."
labUrl: https://labex.io/labs/python-python-string-formatting-633667?course=python-cheatsheet
---

# Python String Formatting

> **From the [Python 3 documentation](https://docs.python.org/3/library/stdtypes.html?highlight=sprintf#printf-style-string-formatting)**
>
> The formatting operations described here (**% operator**) exhibit a variety of quirks that lead to a number of common errors [...]. Using the newer [formatted string literals](#formatted-string-literals-or-f-strings) [...] helps avoid these errors. These alternatives also provide more powerful, flexible and extensible approaches to formatting text.

## % operator

> **Prefer String Literals**
>
> For new code, using [str.format](#strformat), or [formatted string literals](#formatted-string-literals-or-f-strings) (Python 3.6+) over the `%` operator is strongly recommended.

```python
# % operator: old-style string formatting (not recommended for new code)
name = 'Pete'
'Hello %s' % name  # %s = string placeholder
```

```output
"Hello Pete"
```

We can use the `%d` format specifier to convert an int value to a string:

```python
num = 5
'I have %d apples' % num
```

```output
"I have 5 apples"
```

## str.format

Python 3 introduced a new way to do string formatting that was later back-ported to Python 2.7. This makes the syntax for string formatting more regular.

```python
# str.format() method: modern string formatting (Python 2.7+)
name = 'John'
age = 20

"Hello I'm {}, my age is {}".format(name, age)  # {} = placeholder
```

```output
"Hello I'm John, my age is 20"
```

```python
"Hello I'm {0}, my age is {1}".format(name, age)
```

```output
"Hello I'm John, my age is 20"
```

## Formatted String Literals or f-Strings

If your are using Python 3.6+, string `f-Strings` are the recommended way to format strings.

> **From the [Python 3 documentation](https://docs.python.org/3/reference/lexical_analysis.html#f-strings)**
>
> A formatted string literal or f-string is a string literal that is prefixed with `f` or `F`. These strings may contain replacement fields, which are expressions delimited by curly braces {}. While other string literals always have a constant value, formatted strings are really expressions evaluated at run time.

```python
# f-string: recommended way to format strings (Python 3.6+)
name = 'Elizabeth'
f'Hello {name}!'  # f prefix allows expressions in {}
```

```output
'Hello Elizabeth!'
```

:::quiz cheatsheet-string-formatting-1
What prefix is used for f-strings in Python?

- [ ] `fmt`
- [x] `f` or `F`
- [ ] `format`
- [ ] `str`

F-strings are prefixed with `f` or `F` before the opening quote. They allow you to embed expressions inside curly braces `{}`.
:::

It is even possible to do inline arithmetic with it:

```python
# f-strings support expressions: can include calculations inside {}
a = 5
b = 10
f'Five plus ten is {a + b} and not {2 * (a + b)}.'  # Evaluates expressions
```

```output
'Five plus ten is 15 and not 30.'
```

### Multiline f-Strings

```python
name = 'Robert'
messages = 12
(
f'Hi, {name}. '
f'You have {messages} unread messages'
)
```

```output
'Hi, Robert. You have 12 unread messages'
```

### The `=` specifier

This will print the expression and its value:

```python
# = specifier: prints both variable name and value (Python 3.8+)
from datetime import datetime
now = datetime.now().strftime("%b/%d/%Y - %H:%M:%S")
f'date and time: {now=}'  # Prints "now='Nov/14/2022 - 20:50:01'"
```

```output
"date and time: now='Nov/14/2022 - 20:50:01'"
```

### Adding spaces or characters

```python
name = 'Robert'
f"{name.upper() = :-^20}"
```

```output
'name.upper() = -------ROBERT-------'
```

```python
f"{name.upper() = :^20}"
```

```output
'name.upper() =        ROBERT       '
```

```python
f"{name.upper() = :20}"
```

```output
'name.upper() = ROBERT              '
```

## Formatting Digits

Adding thousands separator

```python
a = 10000000
f"{a:,}"
```

```output
'10,000,000'
```

Rounding

```python
a = 3.1415926
f"{a:.2f}"
```

```output
'3.14'
```

:::quiz cheatsheet-string-formatting-2
What does `f"{a:.2f}"` do?

- [ ] Rounds the number to the nearest integer
- [ ] Formats as a percentage
- [x] Formats the number as a float with 2 decimal places
- [ ] Converts to scientific notation

The format specifier `:.2f` formats a number as a float with exactly 2 decimal places. The `.2` specifies the precision, and `f` means float format.
:::

Showing as Percentage

```python
a = 0.816562
f"{a:.2%}"
```

```output
'81.66%'
```

### Number formatting table

| Number     | Format  | Output    | description                                   |
| ---------- | ------- | --------- | --------------------------------------------- |
| 3.1415926  | {:.2f}  | 3.14      | Format float 2 decimal places                 |
| 3.1415926  | {:+.2f} | +3.14     | Format float 2 decimal places with sign       |
| -1         | {:+.2f} | -1.00     | Format float 2 decimal places with sign       |
| 2.71828    | {:.0f}  | 3         | Format float with no decimal places           |
| 4          | {:0>2d} | 04        | Pad number with zeros (left padding, width 2) |
| 4          | {:x<4d} | 4xxx      | Pad number with x’s (right padding, width 4)  |
| 10         | {:x<4d} | 10xx      | Pad number with x’s (right padding, width 4)  |
| 1000000    | {:,}    | 1,000,000 | Number format with comma separator            |
| 0.35       | {:.2%}  | 35.00%    | Format percentage                             |
| 1000000000 | {:.2e}  | 1.00e+09  | Exponent notation                             |
| 11         | {:11d}  | 11        | Right-aligned (default, width 10)             |
| 11         | {:<11d} | 11        | Left-aligned (width 10)                       |
| 11         | {:^11d} | 11        | Center aligned (width 10)                     |

## Template Strings

A simpler and less powerful mechanism, but it is recommended when handling strings generated by users. Due to their reduced complexity, template strings are a safer choice.

```python
from string import Template
name = 'Elizabeth'
t = Template('Hey $name!')
t.substitute(name=name)
```

```output
'Hey Elizabeth!'
```

## Relevant links

- [Manipulating Strings](/cheatsheet/manipulating-strings)
- [Python Data Types Blog Post](/blog/python-data-types)
- [format()](/builtin/format)
- [print()](/builtin/print)
- [str()](/builtin/str)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)

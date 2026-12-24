---
title: '파이썬 컴프리헨션 - 파이썬 치트 시트'
description: '리스트 컴프리헨션은 리스트를 생성하는 간결한 방법입니다'
labUrl: 'https://labex.io/ko/labs/python-python-comprehensions-633649?course=python-cheatsheet'
---

# Python Comprehensions

List Comprehensions 는 다른 리스트로부터 리스트를 생성할 수 있게 해주는 특별한 구문이며, 숫자 및 한두 단계의 중첩된 for 루프를 다룰 때 매우 유용합니다.

> **Python 3 [튜토리얼](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)에서 발췌**
>
> List comprehensions provide a concise way to create lists. [...] or to create a subsequence of those elements that satisfy a certain condition.

## 반복문을 리스트 컴프리헨션으로 바꾸기

반복문 순서대로 `for` 절을 읽습니다. 각 행에서 값을 먼저 걸러낸 뒤 변환합니다. 뒤의 `if`는 원소를 걸러내고 앞의 `if ... else`는 값을 선택합니다.

```python
rows = [[1, -2], [0, 3]]
squares = []
for row in rows:
    for n in row:
        if n > 0:
            squares.append(n ** 2)

squares = [
    n ** 2
    for row in rows
    for n in row
    if n > 0
]
print(squares)  # [1, 9]
```

합계만 필요하면 `sum`에 제너레이터를 전달해 중간 리스트를 생략하세요.

```python
sum(n ** 2 for row in rows for n in row if n > 0)  # 10
```

## List comprehension

기존 컬렉션으로부터 For Loop 를 사용하여 새 리스트를 생성하는 방법은 다음과 같습니다.

```python
# Traditional approach: create list using a for loop
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = []
for n in names:
    new_list.append(n)

new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

List Comprehension 으로 동일한 작업을 수행하는 방법은 다음과 같습니다.

```python
# List comprehension: concise way to create a new list
# Syntax: [expression for item in iterable]
names = ['Charles', 'Susan', 'Patrick', 'George']

new_list = [n for n in names]  # Create list with all names
new_list
```

```output
['Charles', 'Susan', 'Patrick', 'George']
```

:::quiz cheatsheet-comprehensions-1
What is the basic syntax of a list comprehension?

- [x] `[expression for item in iterable]`
- [ ] `(expression for item in iterable)`
- [ ] `{expression for item in iterable}`
- [ ] `expression for item in iterable`

List comprehensions use square brackets `[]` with the syntax `[expression for item in iterable]`. This creates a new list by applying the expression to each item.
:::

숫자로도 동일한 작업을 수행할 수 있습니다.

```python
# Nested list comprehension: create tuples from two ranges
# Equivalent to nested for loops
n = [(a, b) for a in range(1, 3) for b in range(1, 3)]
n
```

```output
[(1, 1), (1, 2), (2, 1), (2, 2)]
```

## Adding conditionals

`new_list`에 'C'로 시작하는 이름만 포함하고 싶을 때, for 루프를 사용한다면 다음과 같이 할 것입니다.

```python
# Traditional approach: filter with if condition
names = ['Charles', 'Susan', 'Patrick', 'George', 'Carol']

new_list = []
for n in names:
    if n.startswith('C'):  # Filter names starting with 'C'
        new_list.append(n)

print(new_list)
```

```output
['Charles', 'Carol']
```

List Comprehension 에서는 `if` 문을 끝에 추가합니다.

```python
# List comprehension with condition: filter items
# Syntax: [expression for item in iterable if condition]
new_list = [n for n in names if n.startswith('C')]
print(new_list)
```

```output
['Charles', 'Carol']
```

:::quiz cheatsheet-comprehensions-2
Where does the `if` condition go in a list comprehension?

- [ ] Before the `for` keyword
- [x] After the `for` clause
- [ ] Inside the expression
- [ ] Before the square brackets

In a list comprehension, the `if` condition comes after the `for` clause: `[expression for item in iterable if condition]`. This filters items based on the condition.
:::

List Comprehension 에서 `if-else` 문을 사용하려면 다음과 같이 합니다.

```python
# List comprehension with if-else: conditional expression
# Syntax: [expression_if_true if condition else expression_if_false for item in iterable]
nums = [1, 2, 3, 4, 5, 6]
new_list = [num*2 if num % 2 == 0 else num for num in nums]  # Double even numbers
print(new_list)
```

```output
[1, 4, 3, 8, 5, 12]
```

> **Set and Dict comprehensions**
>
> The basics of `list` comprehensions also apply to **sets** and **dictionaries**.

## Set comprehension

```python
# Set comprehension: create a set using comprehension syntax
# Syntax: {expression for item in iterable}
b = {"abc", "def"}
{s.upper() for s in b}  # Convert all strings to uppercase
```

```output
{"ABC", "DEF"}
```

## Dict comprehension

```python
# Dict comprehension: swap keys and values
# Syntax: {key_expression: value_expression for item in iterable}
c = {'name': 'Pooka', 'age': 5}
{v: k for k, v in c.items()}  # Reverse key-value pairs
```

```output
{'Pooka': 'name', 5: 'age'}
```

:::quiz cheatsheet-comprehensions-3
What syntax is used for dictionary comprehensions?

- [ ] `[key: value for item in iterable]`
- [ ] `(key: value for item in iterable)`
- [x] `{key_expression: value_expression for item in iterable}`
- [ ] `{key, value for item in iterable}`

Dictionary comprehensions use curly braces `{}` with the syntax `{key_expression: value_expression for item in iterable}`, similar to list comprehensions but with key-value pairs.
:::

List comprehension 은 딕셔너리로부터 생성될 수 있습니다.

```python
# List comprehension from dictionary: create formatted strings
c = {'name': 'Pooka', 'age': 5}
["{}:{}".format(k.upper(), v) for k, v in c.items()]  # Format as "KEY:value"
```

```output
['NAME:Pooka', 'AGE:5']
```

## Relevant links

- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)
- [Python Sets](/cheatsheet/sets)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [데이터 유형](/cheatsheet/basics#데이터-유형)

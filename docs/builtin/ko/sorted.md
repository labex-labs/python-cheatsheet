---
title: 'Python sorted() 내장 함수 - Python 치트 시트'
description: '반복 가능한 (iterable) 항목에서 새 정렬된 리스트를 반환합니다.'
---

# Python sorted() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/functions.html#sorted)에서 발췌**
>
> 반복 가능한 (iterable) 객체의 항목들로 새 정렬된 리스트를 반환합니다.

## 소개

`sorted()` 함수는 반복 가능한 (iterable) 객체의 항목들로 새 정렬된 리스트를 반환합니다. 원본 반복 가능한 객체는 수정하지 않습니다.

`reverse` 매개변수를 사용하여 내림차순으로 정렬할 수도 있습니다.

### 예시

**숫자 리스트 정렬:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**문자열 리스트 정렬:**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**역순 정렬:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## 관련 링크

- [치트 시트: 리스트와 튜플](/cheatsheet/lists-and-tuples)
- [치트 시트: 딕셔너리](/cheatsheet/dictionaries)
- [치트 시트: 함수 (key 인자 관련)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

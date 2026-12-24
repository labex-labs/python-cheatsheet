---
title: 'Python max() 내장 함수 - Python 치트 시트'
description: '반복 가능한 객체 내의 가장 큰 항목 또는 두 개 이상의 인자 중 가장 큰 값을 반환합니다.'
---

# Python max() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/functions.html#max)에서 발췌**
>
> 반복 가능한 (iterable) 객체 내의 가장 큰 항목 또는 두 개 이상의 인자 중 가장 큰 것을 반환합니다.

## 소개

`max()` 함수는 두 가지 방식으로 사용될 수 있습니다.

1. 반복 가능한 객체 (예: [리스트](/builtin/list) 또는 [튜플](/builtin/tuple)) 와 함께 사용하면 가장 큰 항목을 반환합니다.
2. 두 개 이상의 인자와 함께 사용하면 그중 가장 큰 것을 반환합니다.

### 예시

**반복 가능한 객체에서 최댓값 찾기:**

```python
numbers = [1, 2, 10, 40, 5]
print(max(numbers))

letters = ('a', 'b', 'z')
print(max(letters))
```

```output
40
z
```

**여러 인자 중 최댓값 찾기:**

```python
print(max(10, 20, 5))
```

```output
20
```

## 관련 링크

- [치트 시트: 리스트와 튜플](/cheatsheet/lists-and-tuples)
- [min()](/builtin/min)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

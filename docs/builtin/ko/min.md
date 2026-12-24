---
title: 'Python 내장 함수 min() - Python 치트 시트'
description: '반복 가능한 객체 내의 가장 작은 항목 또는 두 개 이상의 인자 중 가장 작은 값을 반환합니다.'
---

# Python min() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/functions.html#min)에서 발췌**
>
> 반복 가능한 객체 내의 가장 작은 항목 또는 두 개 이상의 인자 중 가장 작은 것을 반환합니다.

## 소개

`min()` 함수는 [max()](/builtin/max)의 대응 함수입니다. 두 가지 방식으로 사용할 수 있습니다.

1. 반복 가능한 객체 (예: [리스트](/builtin/list) 또는 [튜플](/builtin/tuple)) 와 함께 사용하면 가장 작은 항목을 반환합니다.
2. 두 개 이상의 인자와 함께 사용하면 그중 가장 작은 것을 반환합니다.

### 예시

**반복 가능한 객체에서 최솟값 찾기:**

```python
numbers = [10, 2, 1, 40, 5]
print(min(numbers))

letters = ('z', 'b', 'a')
print(min(letters))
```

```output
1
a
```

**여러 인자 중 최솟값 찾기:**

```python
print(min(10, 20, 5))
```

```output
5
```

## 관련 링크

- [치트 시트: 리스트 및 튜플](/cheatsheet/lists-and-tuples)
- [max()](/builtin/max)
- [sorted()](/builtin/sorted)
- [sum()](/builtin/sum)

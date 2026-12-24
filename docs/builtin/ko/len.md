---
title: 'Python len() 내장 함수 - 파이썬 치트 시트'
description: '객체의 길이 (항목 수) 를 반환합니다. 인수는 시퀀스 (문자열, 바이트, 튜플, 리스트, 범위 등) 또는 컬렉션 (딕셔너리, 세트, 프로즌 세트 등) 일 수 있습니다.'
---

# Python len() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/functions.html#len)에서 발췌**
>
> 객체의 길이 (항목 수) 를 반환합니다. 인수는 시퀀스 (예: 문자열, 바이트, [튜플](/builtin/tuple), [리스트](/builtin/list) 또는 [range](/builtin/range)) 이거나 컬렉션 (예: [딕셔너리](/builtin/dict), [집합](/builtin/set) 또는 [프리즌 셋](/builtin/frozenset)) 일 수 있습니다.

## 소개

Python 의 `len()` 함수는 객체의 항목 수 (길이) 를 반환하는 내장 함수입니다. 이 객체는 시퀀스 (문자열, 리스트, 튜플 등) 또는 컬렉션 (딕셔너리, 집합 등) 일 수 있습니다.

## 예시

객체의 항목 수를 반환합니다:

```python
len('hello')
len(['cat', 3, 'dog'])
```

```output
5
3
```

## 공백 테스트

> **공백 테스트**
>
> 문자열, 리스트, 딕셔너리 등의 공백 테스트에는
> `len`을 사용해서는 안 되며, 직접적인 부울 평가를 선호해야 합니다.

```python
a = [1, 2, 3]

# 나쁨
if len(a) > 0:  # True 로 평가됨
    print("the list is not empty!")

# 좋음
if a:  # True 로 평가됨
    print("the list is not empty!")
```

```output
the list is not empty!
the list is not empty!
```

## 관련 링크

- [치트 시트: 리스트와 튜플](/cheatsheet/lists-and-tuples)
- [치트 시트: 딕셔너리](/cheatsheet/dictionaries)
- [치트 시트: 집합](/cheatsheet/sets)
- [블로그: Python 데이터 타입](/blog/python-data-types)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

---
title: 'Python 내장 함수 type() - Python 치트 시트'
description: '인수가 하나일 때 객체의 타입을 반환합니다. 반환 값은 타입 객체이며 일반적으로 object.__class__가 반환하는 객체와 동일합니다.'
---

# Python type() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/functions.html#type)에서 발췌**
>
> 인수가 하나일 경우, 객체의 타입을 반환합니다. 반환 값은 타입 객체이며 일반적으로 object.__class__에 의해 반환되는 객체와 동일합니다.

## 소개

Python 의 `type()` 함수는 객체의 타입을 반환하는 내장 함수입니다. 이는 Python 에서 다루는 데이터 유형을 이해하는 데 필수적인 도구입니다.

## 예시

```python
type('span')
type(99)
type(1.1)
type([1, 2])
type((1, 2))
type({1, 2})
type({'a': 1, 'b': 2})
```

```output
<class 'str'>
<class 'int'>
<class 'float'>
<class 'list'>
<class 'tuple'>
<class 'set'>
<class 'dict'>
```

## 관련 링크

- [Python 데이터 유형](/blog/python-data-types/)
- [isinstance()](/builtin/isinstance/)
- [issubclass()](/builtin/issubclass/)
- [str()](/builtin/str/)
- [int()](/builtin/int/)
- [float()](/builtin/float/)
- [list()](/builtin/list/)
- [tuple()](/builtin/tuple/)
- [dict()](/builtin/dict/)
- [set()](/builtin/set/)

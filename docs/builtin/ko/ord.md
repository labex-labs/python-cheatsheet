---
title: 'Python ord() 내장 함수 - Python 치트 시트'
description: '단일 유니코드 문자를 나타내는 문자열이 주어지면 해당 문자의 유니코드 코드 포인트를 나타내는 정수를 반환합니다.'
---

# Python ord() 내장 함수

> **[Python 3 문서](https://docs.python.org/3/library/functions.html#ord)에서 발췌**
>
> 하나의 유니코드 문자를 나타내는 문자열이 주어지면 해당 문자의 유니코드 코드 포인트를 나타내는 정수를 반환합니다.

## 소개

`ord()` 함수는 [chr()](/builtin/chr)의 역함수입니다. 단일 문자열을 인수로 받아 해당 유니코드 코드 포인트 (정수) 를 반환합니다.

### 예시

```python
# 문자의 유니코드 코드 포인트 가져오기
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## 관련 링크

- [치트 시트: 문자열 조작](/cheatsheet/manipulating-strings)
- [블로그: Python 데이터 유형](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

---
title: 'Python dict() 내장 함수 - Python 치트 시트'
description: '새로운 딕셔너리를 생성합니다. dict 객체는 딕셔너리 클래스입니다. 이 클래스에 대한 문서는 dict 및 Mapping Types — dict 를 참조하십시오.'
---

# Python dict() 내장 함수

> **[Python 3 설명서](https://docs.python.org/3/library/stdtypes.html#dict)에서 발췌**
>
> 새로운 딕셔너리를 생성합니다. `dict` 객체는 딕셔너리 클래스입니다.

Python 의 `dict()` 생성자는 딕셔너리를 생성하는 다용도 방법입니다.

빈 딕셔너리를 생성하거나, 키워드 인수를 사용하거나, 키 - 값 쌍의 [반복 가능한 (iterable)](/builtin/iter) 객체로부터 딕셔너리를 생성할 수 있습니다.

## 예시

**빈 딕셔너리 생성:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**키워드 인수를 사용하여 딕셔너리 생성:**

```python
# 키워드 인수 사용
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**반복 가능한 객체로부터 딕셔너리 생성:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

빈 딕셔너리 생성:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## 관련 링크

- [`iter()`](/builtin/iter)
- [딕셔너리](/cheatsheet/dictionaries)
- [Python 데이터 타입](/blog/python-data-types)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

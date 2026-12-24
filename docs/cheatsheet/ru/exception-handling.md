---
title: 'Обработка исключений Python - Шпаргалка по Python'
description: 'В Python обработка исключений — это процесс реагирования на возникновение исключений.'
labUrl: 'https://labex.io/ru/labs/python-python-exception-handling-633656?course=python-cheatsheet'
---

# Обработка исключений в Python

> **[Обработка исключений](https://en.wikipedia.org/wiki/Exception_handling)**
>
> В вычислениях и компьютерном программировании обработка исключений — это процесс реагирования на возникновение исключений — аномальных или исключительных условий, требующих специальной обработки.

В Python есть много [встроенных исключений](https://docs.python.org/3/library/exceptions.html), которые вызываются, когда программа сталкивается с ошибкой, и большинство внешних библиотек, таких как популярная [Requests](https://requests.readthedocs.io/en/latest), включают свои [пользовательские исключения](https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions), с которыми нам придется иметь дело.

## Базовая обработка исключений

Нельзя делить на ноль, это математическая истина, и если вы попытаетесь сделать это в Python, интерпретатор вызовет встроенное исключение [ZeroDivisionError](https://docs.python.org/3/library/exceptions.html#ZeroDivisionError):

```python
def divide(dividend , divisor):
    print(dividend / divisor)

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ZeroDivisionError: division by zero
```

Предположим, мы не хотим, чтобы наше выполнение программы останавливалось или чтобы пользователю выводился непонятный ему результат. Скажем, мы хотим напечатать полезное и понятное сообщение, тогда нам нужно **_обработать_** исключение с помощью ключевых слов `try` и `except`:

```python
# try-except: обрабатывать исключения корректно
def divide(dividend , divisor):
    try:  # Попытаться выполнить этот код
        print(dividend / divisor)
    except ZeroDivisionError:  # Перехватить конкретный тип исключения
        print('You can not divide by 0')

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
```

:::quiz cheatsheet-exception-handling-1
Какие ключевые слова используются для обработки исключений в Python?

- [x] `try` и `except`
- [ ] `catch` и `handle`
- [ ] `error` и `rescue`
- [ ] `if` и `else`

Python использует `try` для обозначения кода, который может вызвать исключение, и `except` для обработки конкретных возникающих исключений.
:::

## Обработка нескольких исключений с помощью одного блока исключений

Вы также можете обрабатывать несколько исключений в одной строке, как показано ниже, без необходимости создавать несколько блоков исключений.

```python
# Обработка нескольких исключений в одном блоке except
def divide(dividend , divisor):
    try:
        if (dividend == 10):
          var = 'str' + 1  # Это вызовет TypeError
        else:
          print(dividend / divisor)
    except (ZeroDivisionError, TypeError) as error:  # Перехват нескольких типов исключений
        print(error)  # Вывод сообщения об ошибке

divide(dividend=20, divisor=5)
```

```output
4
```

```python
divide(dividend=10, divisor=5)
```

```output
can only concatenate str (not "int") to str
```

```python
divide(dividend=10, divisor=0)
```

```output
division by zero
```

:::quiz cheatsheet-exception-handling-2
Можно ли обрабатывать несколько типов исключений в одном блоке `except`?

- [ ] Нет, для каждого типа исключения необходимо использовать отдельные блоки `except`
- [x] Да, поместив их в кортеж, например `except (Exception1, Exception2)`
- [ ] Да, но только если они связаны
- [ ] Нет, Python этого не поддерживает

Вы можете обрабатывать несколько типов исключений в одном блоке `except`, поместив их в кортеж: `except (ZeroDivisionError, TypeError) as error:`
:::

## Код finally при обработке исключений

Код внутри секции `finally` всегда выполняется, независимо от того, было ли вызвано исключение или нет:

```python
# Блок finally: выполняется всегда, независимо от исключений
def divide(dividend , divisor):
    try:
        print(dividend / divisor)
    except ZeroDivisionError:
        print('You can not divide by 0')
    finally:  # Выполняется всегда, даже если произошло исключение
        print('Execution finished')

divide(dividend=10, divisor=5)
```

```output
2.0
Execution finished
```

```python
divide(dividend=10, divisor=0)
```

```output
You can not divide by 0
Execution finished
```

:::quiz cheatsheet-exception-handling-3
Когда выполняется блок `finally`?

- [ ] Только когда возникает исключение
- [ ] Только когда исключение не возникает
- [x] Всегда, независимо от того, произошло исключение или нет
- [ ] Никогда

Блок `finally` выполняется всегда, независимо от того, произошло исключение или нет. Он полезен для кода очистки, который должен быть выполнен независимо от результата.
:::

## Пользовательские исключения

Пользовательские исключения инициализируются путем создания `class`, который наследуется от базового класса `Exception` Python, и вызываются с помощью ключевого слова `raise`:

```python
# Пользовательское исключение: создается путем наследования от класса Exception
class MyCustomException(Exception):
    pass

raise MyCustomException  # Вызов пользовательского исключения
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException
```

Чтобы объявить сообщение пользовательского исключения, вы можете передать его в качестве параметра:

```python
class MyCustomException(Exception):
    pass

raise MyCustomException('A custom message for my custom exception')
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException: A custom message for my custom exception
```

Обработка пользовательского исключения такая же, как и любой другой:

```python
try:
    raise MyCustomException('A custom message for my custom exception')
except MyCustomException:
    print('My custom exception was raised')
```

```output
My custom exception was raised
```

:::quiz cheatsheet-exception-handling-4
Как создать пользовательское исключение в Python?

- [x] Создать класс, который наследуется от класса `Exception`
- [ ] Использовать декоратор `@exception`
- [ ] Вызвать `Exception.create()`
- [ ] Импортировать его из специального модуля

Пользовательские исключения создаются путем определения класса, который наследуется от базового класса `Exception`. Затем их можно вызывать и обрабатывать так же, как и встроенные исключения.
:::

## Соответствующие ссылки

- [Control Flow](/cheatsheet/control-flow)
- [breakpoint()](/builtin/breakpoint)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)

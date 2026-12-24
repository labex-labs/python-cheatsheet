---
title: 'Встроенная функция Python open() - Шпаргалка по Python'
description: 'Открывает файл и возвращает соответствующий файловый объект. Если файл не может быть открыт, вызывается OSError. См. раздел Чтение и запись файлов для получения дополнительных примеров использования этой функции.'
---

# Встроенная функция Python open()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#open)**
>
> Открывает файл и возвращает соответствующий файловый объект. Если файл не может быть открыт, вызывается OSError. См. [Чтение и запись файлов](/cheatsheet/file-directory-path) для получения дополнительных примеров использования этой функции.

## Введение

Функция `open()` в Python используется для открытия файла и возвращает файловый объект. Это стандартный способ взаимодействия с файлами в вашей системе. Вы можете указать режим открытия файла, например, чтение (`read`), запись (`write`) или добавление (`append`).

## Примеры

```python
# Открывает совершенно новый файл (в режиме 'x' вызовет ошибку, если он уже существует)
spam = open('spam.txt', mode='x')
spam.write('My first line\n\n')
spam.close()
```

```python
# Добавляет содержимое в файл и автоматически закрывает его после этого
with open('spam.txt', mode='a') as spam:
    spam.write('My second line')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
My first line

My second line
```

## Связанные ссылки

- [Шпаргалка: Чтение и запись файлов](/cheatsheet/reading-and-writing-files)
- [Шпаргалка: Путь к файлу и каталогу](/cheatsheet/file-directory-path)
- [Шпаргалка: Менеджеры контекста (оператор with)](/cheatsheet/context-manager)
- [Блог: Основы Pathlib](/blog/python-pathlib-essentials)
- [Модуль: os](/modules/os-module)
- [Модуль: pathlib](/modules/pathlib-module)

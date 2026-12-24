---
title: 'Чтение и запись файлов - Шпаргалка по Python'
description: 'Для чтения/записи в файл в Python используйте оператор with, который автоматически закроет файл и позаботится об управлении ресурсами.'
labUrl: 'https://labex.io/ru/labs/python-python-reading-and-writing-files-633663?course=python-cheatsheet'
---

# Чтение и запись файлов

Для более подробного изучения манипуляций с путями к файлам и каталогам см. страницу [Пути к файлам и каталогам](/cheatsheet/file-directory-path).

## Процесс чтения/записи файлов

Для чтения/записи в файл в Python рекомендуется использовать оператор `with`, который автоматически закроет файл после завершения работы, управляя доступными ресурсами.

## Открытие и чтение файлов

Функция `open` открывает файл и возвращает соответствующий файловый объект.

```python
# Чтение файла с использованием оператора 'with': автоматически закрывает файл по завершении
with open('/home/labex/project/hi.txt') as hello_file:
    hello_content = hello_file.read()  # Читает все содержимое файла

hello_content
```

```output
'Hello World!'
```

:::quiz cheatsheet-reading-and-writing-files-1
Каково основное преимущество использования оператора `with` при открытии файлов?

- [x] Файл автоматически закрывается по завершении, даже если возникает ошибка
- [ ] Файлы открываются быстрее
- [ ] Файлы можно открывать одновременно в режиме чтения и записи
- [ ] Файлы автоматически сжимаются

Оператор `with` гарантирует, что файл будет автоматически закрыт при выходе из блока, даже если возникает исключение. Это помогает правильно управлять ресурсами.
:::

Альтернативно, вы можете использовать метод _readlines()_, чтобы получить список строковых значений из файла, по одной строке для каждой строки текста:

```python
# Метод readlines(): возвращает список строк, по одной на строку
with open('sonnet29.txt') as sonnet_file:
    sonnet_file.readlines()  # Возвращает список, где каждая строка является строкой
```

```output
['When, in disgrace with fortune and men's eyes,\n',
 ' I all alone beweep my  outcast state,\n',
 "And trouble deaf heaven with my bootless cries,\n",
 "And look upon myself and curse my fate,']
```

Вы также можете итерироваться по файлу построчно:

```python
# Итерация по файлу построчно (эффективно по памяти для больших файлов)
with open('sonnet29.txt') as sonnet_file:
    for line in sonnet_file:  # Файловый объект итерируем
        print(line, end='')  # Печать без дополнительного перевода строки
```

```output
When, in disgrace with fortune and men's eyes,
I all alone beweep my outcast state,
And trouble deaf heaven with my bootless cries,
And look upon myself and curse my fate,
```

## Запись в файлы

```python
# Запись в файл: режим 'w' перезаписывает существующий файл
with open('bacon.txt', 'w') as bacon_file:  # 'w' = режим записи
    bacon_file.write('Hello world!\n')  # Возвращает количество записанных символов
```

```output
13
```

```python
# Добавление в файл: режим 'a' добавляет содержимое в конец существующего файла
with open('bacon.txt', 'a') as bacon_file:  # 'a' = режим добавления
    bacon_file.write('Bacon is not a vegetable.')
```

```output
25
```

```python
with open('bacon.txt') as bacon_file:
    content = bacon_file.read()

print(content)
```

```output
Hello world!
Bacon is not a vegetable.
```

:::quiz cheatsheet-reading-and-writing-files-2
В чем разница между открытием файла в режиме `'w'` и режиме `'a'`?

- [ ] `'w'` для чтения, `'a'` для записи
- [x] `'w'` перезаписывает файл, `'a'` добавляет в конец файла
- [ ] `'w'` для Windows, `'a'` для Apple
- [ ] Разницы нет

Режим `'w'` открывает файл для записи и перезаписывает любое существующее содержимое. Режим `'a'` открывает файл для добавления, добавляя новое содержимое в конец файла.
:::

## Связанные ссылки

- [Пути к файлам и каталогам](/cheatsheet/file-directory-path)
- [JSON и YAML](/cheatsheet/json-yaml)
- [10 основных операций с файловой системой, которые должен знать каждый разработчик](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [print()](/builtin/print)

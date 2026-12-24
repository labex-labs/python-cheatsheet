---
title: 'Python JSON и YAML - Справочник Python'
description: 'JSON (JavaScript Object Notation) — это легкий формат для хранения и передачи данных. JSON часто используется при отправке данных с сервера на веб-страницу.'
labUrl: 'https://labex.io/ru/labs/python-python-json-and-yaml-633659?course=python-cheatsheet'
---

# JSON и YAML

## JSON

JSON (JavaScript Object Notation) — это легковесный формат для хранения и передачи данных. JSON часто используется, когда данные отправляются с сервера на веб-страницу.

```python
# Read JSON file: json.load() parses JSON from file object
import json
with open("filename.json", "r") as f:  # Открыть файл в режиме чтения
    content = json.load(f)  # Разобрать JSON и вернуть Python dict/list
```

Запись JSON-файла с помощью:

```python
# Write JSON file: json.dump() writes Python object as JSON
import json

content = {"name": "Joe", "age": 20}
with open("filename.json", "w") as f:  # Открыть файл в режиме записи
    json.dump(content, f, indent=2)  # Записать JSON с отступом в 2 пробела
```

:::quiz cheatsheet-json-yaml-1
Какая функция используется для записи словаря Python в файл JSON?

- [ ] `json.write()`
- [x] `json.dump()`
- [ ] `json.save()`
- [ ] `json.export()`

Функция `json.dump()` записывает объект Python (например, словарь) в файл JSON. `json.load()` используется для чтения файлов JSON.
:::

## YAML

По сравнению с JSON, YAML обеспечивает гораздо лучшую читаемость для человека и дает возможность добавлять комментарии. Это удобный выбор для конфигурационных файлов, которые будут редактироваться человеком.

Существуют две основные библиотеки, предоставляющие доступ к файлам YAML:

- [PyYaml](https://pypi.python.org/pypi/PyYAML)
- [Ruamel.yaml](https://pypi.python.org/pypi/ruamel.yaml)

Установите их с помощью `pip install` в вашей виртуальной среде.

Первая проще в использовании, но вторая, Ruamel, гораздо лучше реализует спецификацию YAML и позволяет, например, изменять содержимое YAML без изменения комментариев.

Открытие файла YAML с помощью:

```python
# Read YAML file using ruamel.yaml library
from ruamel.yaml import YAML

with open("filename.yaml") as f:
    yaml=YAML()  # Создать экземпляр парсера YAML
    yaml.load(f)  # Разобрать YAML и вернуть Python dict/list
```

:::quiz cheatsheet-json-yaml-2
Какое одно из преимуществ YAML перед JSON?

- [ ] Файлы YAML меньше
- [ ] YAML быстрее разбирается
- [x] YAML допускает комментарии и более читаем для человека
- [ ] YAML встроен в Python

YAML допускает комментарии и более читаем для человека, чем JSON, что делает его удобным выбором для конфигурационных файлов, которые должны редактироваться людьми.
:::

## Anyconfig

[Anyconfig](https://pypi.python.org/pypi/anyconfig) — очень удобный пакет, позволяющий полностью абстрагировать базовый формат конфигурационного файла. Он позволяет загружать словарь Python из JSON, YAML, TOML и других форматов.

Установите его с помощью:

```bash
pip install anyconfig
```

Использование:

```python
# anyconfig: load configuration files in various formats (JSON, YAML, TOML, etc.)
import anyconfig
conf1 = anyconfig.load("/path/to/foo/conf.d/a.yml")  # Автоматическое определение формата
```

:::quiz cheatsheet-json-yaml-3
Что позволяет делать библиотека anyconfig?

- [x] Загружать конфигурационные файлы в различных форматах (JSON, YAML, TOML) без указания формата
- [ ] Преобразовывать между различными форматами конфигурации
- [ ] Проверять синтаксис конфигурационного файла
- [ ] Шифровать конфигурационные файлы

Библиотека anyconfig абстрагирует базовый формат конфигурационного файла, позволяя загружать словари Python из JSON, YAML, TOML и других форматов без необходимости знать, какой формат используется.
:::

## Relevant links

- [Чтение и запись файлов](/cheatsheet/reading-and-writing-files)
- [Словари Python](/cheatsheet/dictionaries)
- [Модуль json](/modules/json-module)
- [10 основных операций с файловой системой, которые должен знать каждый разработчик](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [dict()](/builtin/dict)

---
title: "Модуль Threading Python - Шпаргалка Python"
description: "Модуль `threading` позволяет запускать несколько потоков в одном процессе и координировать их с помощью блокировок."
---

# Модуль Threading Python

Модуль `threading` позволяет запускать несколько потоков в одном процессе и координировать их с помощью блокировок.

```python
import threading
```

Потоки полезны, когда нужно ждать ввода-вывода, например сетевых запросов или операций с файлами. Обычно это не лучший способ ускорить Python-код, сильно нагружающий CPU.

## CPython 3.14 & GIL

В CPython 3.14 GIL по умолчанию включён. Начиная с версии 3.13 можно отдельно проверить сборку и состояние процесса. Загрузка нативного расширения может снова включить GIL.

```python
import sys
import sysconfig

free_threaded = sysconfig.get_config_var("Py_GIL_DISABLED") == 1
print("Free-threaded build:", free_threaded)
print("GIL enabled:", sys._is_gil_enabled())
```

Даже в сборке без GIL защищайте блокировкой связанные изменения общего состояния. [CPython](https://docs.python.org/3/howto/free-threading-python.html)

## Запуск потока

```python
import threading

def worker():
    print('working')

thread = threading.Thread(target=worker)
thread.start()
thread.join()
```

```output
working
```

`start()` запускает поток. `join()` ждет его завершения, прежде чем продолжить основную программу.

## Передача аргументов

```python
import threading

def greet(name):
    print(f'hello {name}')

thread = threading.Thread(target=greet, args=('Ada',))
thread.start()
thread.join()
```

```output
hello Ada
```

Используйте `args` для позиционных аргументов и `kwargs` для именованных.

## Использование блокировки

Блокировки помогают защищать общее состояние.

```python
import threading

counter = 0
lock = threading.Lock()

with lock:
    counter += 1

print(counter)
```

```output
1
```

## Запуск нескольких потоков

```python
import threading

results = []
lock = threading.Lock()

def worker(number):
    with lock:
        results.append(f'worker {number}')

threads = []
for number in range(3):
    thread = threading.Thread(target=worker, args=(number,))
    threads.append(thread)
    thread.start()

for thread in threads:
    thread.join()

print(sorted(results))
```

```output
['worker 0', 'worker 1', 'worker 2']
```

Фактический порядок завершения может отличаться, потому что потоки работают одновременно, поэтому пример сортирует результат перед выводом.

## Ссылки по теме

- [Модуль: subprocess](/modules/subprocess-module)
- [Шпаргалка: функции](/cheatsheet/functions)
- [Шпаргалка: менеджеры контекста](/cheatsheet/context-manager)

---
title: Python Threading Module - Python Cheat Sheet
description: The threading module lets you run multiple threads in the same process and coordinate them with locks.
---

# Python Threading Module

The `threading` module lets you run multiple threads in the same process and coordinate them with locks.

```python
import threading
```

Threads are useful for waiting on I/O, such as network requests or file operations. They are not usually the best way to speed up CPU-heavy Python code.

## CPython 3.14 & GIL

CPython 3.14 still enables the GIL by default. In 3.13 and later, check both the build and the running process. Loading a native extension can turn the GIL back on.

```python
import sys
import sysconfig

free_threaded = sysconfig.get_config_var("Py_GIL_DISABLED") == 1
print("Free-threaded build:", free_threaded)
print("GIL enabled:", sys._is_gil_enabled())
```

Use a lock for updates to shared state that must happen together, even on a free-threaded build. [CPython](https://docs.python.org/3/howto/free-threading-python.html)

## Starting a thread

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

`start()` begins the thread. `join()` waits for it to finish before the main program continues.

## Passing arguments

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

Use `args` for positional arguments and `kwargs` for keyword arguments.

## Using a lock

Locks help protect shared state.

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

## Running several threads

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

The actual completion order may vary because threads run concurrently, so this example sorts the result before printing.

## Relevant links

- [Module: subprocess](/modules/subprocess-module)
- [Cheat Sheet: Functions](/cheatsheet/functions)
- [Cheat Sheet: Context Manager](/cheatsheet/context-manager)

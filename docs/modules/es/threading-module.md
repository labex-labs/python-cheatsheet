---
title: "Módulo Threading de Python - Hoja de trucos de Python"
description: "El módulo `threading` te permite ejecutar varios hilos en el mismo proceso y coordinarlos con bloqueos."
---

# Módulo Threading de Python

El módulo `threading` te permite ejecutar varios hilos en el mismo proceso y coordinarlos con bloqueos.

```python
import threading
```

Los hilos son útiles cuando hay que esperar E/S, como peticiones de red u operaciones con archivos. Normalmente no son la mejor forma de acelerar código Python muy exigente para la CPU.

## CPython 3.14 & GIL

CPython 3.14 mantiene el GIL activo por defecto. Desde la versión 3.13 puedes comprobar tanto la compilación como el proceso en ejecución. Una extensión nativa puede reactivar el GIL.

```python
import sys
import sysconfig

free_threaded = sysconfig.get_config_var("Py_GIL_DISABLED") == 1
print("Free-threaded build:", free_threaded)
print("GIL enabled:", sys._is_gil_enabled())
```

Usa un bloqueo para agrupar cambios en el estado compartido, incluso en una compilación sin GIL. [CPython](https://docs.python.org/3/howto/free-threading-python.html)

## Iniciar un hilo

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

`start()` inicia el hilo. `join()` espera a que termine antes de que continúe el programa principal.

## Pasar argumentos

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

Usa `args` para argumentos posicionales y `kwargs` para argumentos con nombre.

## Usar un bloqueo

Los bloqueos ayudan a proteger el estado compartido.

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

## Ejecutar varios hilos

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

El orden real de finalización puede variar porque los hilos se ejecutan concurrentemente, así que este ejemplo ordena el resultado antes de imprimirlo.

## Enlaces relacionados

- [Módulo: subprocess](/modules/subprocess-module)
- [Hoja de trucos: Funciones](/cheatsheet/functions)
- [Hoja de trucos: Gestor de contexto](/cheatsheet/context-manager)

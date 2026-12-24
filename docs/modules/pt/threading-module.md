---
title: "Módulo Threading do Python - Folha de Referência Python"
description: "O módulo `threading` permite executar várias threads no mesmo processo e coordená-las com locks."
---

# Módulo Threading do Python

O módulo `threading` permite executar várias threads no mesmo processo e coordená-las com locks.

```python
import threading
```

Threads são úteis quando se espera por E/S, como requisições de rede ou operações de arquivo. Normalmente não são a melhor forma de acelerar código Python pesado em CPU.

## CPython 3.14 & GIL

O CPython 3.14 ainda ativa o GIL por padrão. Desde a versão 3.13, é possível verificar a compilação e o processo em execução separadamente. Carregar uma extensão nativa pode reativar o GIL.

```python
import sys
import sysconfig

free_threaded = sysconfig.get_config_var("Py_GIL_DISABLED") == 1
print("Free-threaded build:", free_threaded)
print("GIL enabled:", sys._is_gil_enabled())
```

Use um bloqueio para alterações que precisam ocorrer juntas no estado compartilhado, mesmo em uma compilação sem GIL. [CPython](https://docs.python.org/3/howto/free-threading-python.html)

## Iniciando uma thread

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

`start()` inicia a thread. `join()` espera que ela termine antes de continuar o programa principal.

## Passando argumentos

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

Use `args` para argumentos posicionais e `kwargs` para argumentos nomeados.

## Usando um lock

Locks ajudam a proteger estado compartilhado.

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

## Executando várias threads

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

A ordem real de conclusão pode variar porque as threads rodam em paralelo, então este exemplo ordena o resultado antes de imprimir.

## Links relacionados

- [Módulo: subprocess](/modules/subprocess-module)
- [Folha de Referência: Funções](/cheatsheet/functions)
- [Folha de Referência: Gerenciadores de contexto](/cheatsheet/context-manager)

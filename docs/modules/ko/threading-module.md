---
title: "Python Threading 모듈 - Python 치트시트"
description: "`threading` 모듈은 같은 프로세스에서 여러 스레드를 실행하고 락으로 조정할 수 있게 해줍니다."
---

# Python Threading 모듈

`threading` 모듈은 같은 프로세스에서 여러 스레드를 실행하고 락으로 조정할 수 있게 해줍니다.

```python
import threading
```

스레드는 네트워크 요청이나 파일 작업처럼 I/O를 기다릴 때 유용합니다. 하지만 CPU를 많이 쓰는 Python 코드를 빠르게 만드는 데는 보통 가장 좋은 방법이 아닙니다.

## CPython 3.14 & GIL

CPython 3.14에서도 기본적으로 GIL이 활성화됩니다. 3.13부터는 빌드 설정과 실행 중인 프로세스의 상태를 따로 확인할 수 있습니다. 네이티브 확장 모듈을 불러오면 GIL이 다시 활성화될 수 있습니다.

```python
import sys
import sysconfig

free_threaded = sysconfig.get_config_var("Py_GIL_DISABLED") == 1
print("Free-threaded build:", free_threaded)
print("GIL enabled:", sys._is_gil_enabled())
```

자유 스레딩 빌드에서도 함께 처리해야 하는 공유 상태 변경은 잠금으로 보호하세요. [CPython](https://docs.python.org/3/howto/free-threading-python.html)

## 스레드 시작하기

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

`start()`는 스레드를 시작합니다. `join()`은 스레드가 끝날 때까지 기다린 뒤 메인 프로그램을 계속 진행합니다.

## 인자 전달하기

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

`args`는 위치 인자에, `kwargs`는 키워드 인자에 사용합니다.

## 락 사용하기

락은 공유 상태를 보호하는 데 도움이 됩니다.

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

## 여러 스레드 실행하기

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

스레드는 동시에 실행되므로 실제 완료 순서는 달라질 수 있습니다. 그래서 이 예제는 출력하기 전에 결과를 정렬합니다.

## 관련 링크

- [모듈: subprocess](/modules/subprocess-module)
- [치트시트: 함수](/cheatsheet/functions)
- [치트시트: 컨텍스트 매니저](/cheatsheet/context-manager)

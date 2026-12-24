---
title: 'Пути к файлам и каталогам - Шпаргалка Python'
description: 'В Python есть два основных модуля для работы с путями: os.path и pathlib.'
labUrl: 'https://labex.io/ru/labs/python-python-file-and-directory-path-manipulation-633657?course=python-cheatsheet'
---

# Обработка путей к файлам и каталогам

Для глубокого погружения в практические операции с файловой системой ознакомьтесь с нашей статьей в блоге: [10 основных операций с файловой системой, которые должен знать каждый разработчик](/blog/python-pathlib-essentials).

В Python есть два основных модуля для работы с путями.
Один — это модуль [os.path](/modules/os-module), а другой — модуль [pathlib](/modules/pathlib-module).

> **Pathlib против модуля OS**
>
> `pathlib` предоставляет гораздо больше функций, чем перечислено выше, например, получение имени файла, получение расширения файла, чтение/запись файла без его ручного открытия и т. д. См. [официальную документацию](https://docs.python.org/3/library/pathlib.html), если хотите узнать больше.

## Пути в Linux и Windows

В Windows пути записываются с использованием обратных слешей (`\`) в качестве разделителя между именами папок. В операционных системах на базе Unix, таких как macOS, Linux и BSD, в качестве разделителя путей используется прямая косая черта (`/`). Объединение путей может стать головной болью, если ваш код должен работать на разных платформах.

К счастью, модуль Python `pathlib` предоставляет простой способ справиться с этим.

Использование `pathlib` в \*nix:

```python
# pathlib.Path: кроссплатформенная обработка путей
from pathlib import Path

print(Path('usr').joinpath('bin').joinpath('spam'))  # Объединить компоненты пути
```

```output
usr/bin/spam
```

`pathlib` также предоставляет ярлык для `joinpath` с использованием оператора `/`:

```python
# Оператор Path (/): удобный способ объединения путей (кроссплатформенный)
from pathlib import Path

print(Path('usr') / 'bin' / 'spam')  # Использовать оператор / вместо joinpath()
```

```output
usr/bin/spam
```

Обратите внимание, что разделитель путей отличается между Windows и операционными системами на базе Unix, поэтому вам следует использовать `pathlib` вместо конкатенации строк для объединения путей.

:::quiz cheatsheet-file-directory-path-1
Какой правильный способ объединить пути с помощью pathlib в Python?

- [ ] `Path('usr') + 'bin' + 'spam'`
- [x] `Path('usr') / 'bin' / 'spam'`
- [ ] `Path('usr').join('bin').join('spam')`
- [ ] `Path('usr/bin/spam')`

Оператор `/` является рекомендуемым способом объединения путей с помощью pathlib. Он работает кроссплатформенно и более читабелен, чем конкатенация строк.
:::

Объединение путей полезно, если вам нужно создать разные пути к файлам в одном и том же каталоге.

Использование `pathlib` в \*nix:

```python
# Path.home(): получить домашний каталог пользователя, объединить с именами файлов
my_files = ['accounts.txt', 'details.csv', 'invite.docx']
home = Path.home()  # Получить путь к домашнему каталогу
for filename in my_files:
    print(home / filename)  # Объединить путь к дому с каждым именем файла
```

```output
/home/labex/project/accounts.txt
/home/labex/project/details.csv
/home/labex/project/invite.docx
```

### Развертывание домашнего каталога пользователя

Использование `os.path.expanduser()` для развертывания `~` в домашний каталог пользователя:

```python
import os.path

# Развернуть ~ в домашний каталог пользователя
print(os.path.expanduser('~'))
```

```output
/home/labex/project
```

```python
# Развернуть ~/Documents в полный путь
print(os.path.expanduser('~/Documents'))
```

```output
/home/labex/project/Documents
```

```python
# Работает с путями, содержащими ~
print(os.path.expanduser('~/myfile.txt'))
```

```output
/home/labex/project/myfile.txt
```

## Текущий рабочий каталог

Вы можете получить текущий рабочий каталог с помощью `pathlib`:

```python
# Path.cwd(): получить текущий рабочий каталог
from pathlib import Path

print(Path.cwd())  # Возвращает текущий рабочий каталог в виде объекта Path
```

```output
/home/labex/project
```

## Создание новых папок

Использование `pathlib` в \*nix:

```python
from pathlib import Path
cwd = Path.cwd()
(cwd / 'delicious' / 'walnut' / 'waffles').mkdir()
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
  File "/usr/lib/python3.6/pathlib.py", line 1226, in mkdir
    self._accessor.mkdir(self, mode)
  File "/usr/lib/python3.6/pathlib.py", line 387, in wrapped
    return strfunc(str(pathobj), *args)
FileNotFoundError: [Errno 2] No such file or directory: '/home/labex/project/delicious/walnut/waffles'
```

О нет, мы получили досадную ошибку! Причина в том, что каталога 'delicious' не существует, поэтому мы не можем создать каталоги 'walnut' и 'waffles' внутри него. Чтобы это исправить, сделайте следующее:

```python
# mkdir(parents=True): создать каталог и все родительские каталоги, если необходимо
from pathlib import Path
cwd = Path.cwd()
(cwd / 'delicious' / 'walnut' / 'waffles').mkdir(parents=True)  # Создать вложенные каталоги
```

И все в порядке :)

## Абсолютные и относительные пути

Существует два способа указать путь к файлу.

- **Абсолютный путь**, который всегда начинается с корневой папки
- **Относительный путь**, который относителен к текущему рабочему каталогу программы

Также существуют папки с точкой (`.`) и двумя точками (`..`). Это не настоящие папки, а специальные имена, которые можно использовать в пути. Одна точка (“точка”) для имени папки является сокращением для “текущий каталог”. Две точки (“точка-точка”) означают “родительский каталог”.

### Обработка абсолютных путей

Чтобы проверить, является ли путь абсолютным, используя `pathlib`:

```python
from pathlib import Path
Path('/').is_absolute()
```

```output
True
```

```python
Path('..').is_absolute()
```

```output
False
```

:::quiz cheatsheet-file-directory-path-2
Что вернет `Path('/').is_absolute()`?

- [x] `True`
- [ ] `False`
- [ ] `None`
- [ ] `'/'`

Метод `is_absolute()` возвращает `True` для абсолютных путей (тех, которые начинаются с `/` в Unix или буквы диска в Windows).
:::

Вы можете извлечь абсолютный путь с помощью `pathlib`:

```python
from pathlib import Path
print(Path.cwd())
```

```output
/home/labex/project
```

```python
print(Path('..').resolve())
```

```output
/home
```

### Обработка относительных путей

Вы можете получить относительный путь от начального пути к другому пути с помощью `pathlib`:

```python
from pathlib import Path
print(Path('/etc/passwd').relative_to('/'))
```

```output
etc/passwd
```

## Проверка допустимости пути и файла

### Проверка существования файла/каталога

Использование `pathlib` в \*nix:

```python
from pathlib import Path

Path('.').exists()
```

```output
True
```

```python
Path('setup.py').exists()
```

```output
True
```

```python
Path('/etc').exists()
```

```output
True
```

```python
Path('nonexistentfile').exists()
```

```output
False
```

### Проверка, является ли путь файлом

Использование `pathlib` в \*nix:

```python
from pathlib import Path

Path('setup.py').is_file()
```

```output
True
```

```python
Path('/home').is_file()
```

```output
False
```

```python
Path('nonexistentfile').is_file()
```

```output
False
```

:::quiz cheatsheet-file-directory-path-3
Что вернет `Path('setup.py').is_file()`, если setup.py существует?

- [ ] `'setup.py'`
- [ ] `False`
- [x] `True`
- [ ] `None`

Метод `is_file()` возвращает `True`, если путь существует и является файлом, и `False` в противном случае.
:::

### Проверка, является ли путь каталогом

Использование `pathlib` в \*nix:

```python
from pathlib import Path

Path('/').is_dir()
```

```output
True
```

```python
Path('setup.py').is_dir()
```

```output
False
```

```python
Path('/spam').is_dir()
```

```output
False
```

## Получение размера файла в байтах

Использование `pathlib` в \*nix:

```python
from pathlib import Path

stat = Path('/bin/python3.6').stat()
print(stat) # stat содержит некоторую другую информацию о файле
```

```output
os.stat_result(st_mode=33261, st_ino=141087, st_dev=2051, st_nlink=2, st_uid=0,
--snip--
st_gid=0, st_size=10024, st_atime=1517725562, st_mtime=1515119809, st_ctime=1517261276)
```

```python
print(stat.st_size) # размер в байтах
```

```output
10024
```

## Перечисление каталогов

Перечисление содержимого каталога с помощью `pathlib` в \*nix:

```python
from pathlib import Path

for f in Path('/usr/bin').iterdir():
    print(f)
```

```output
...
/usr/bin/tiff2rgba
/usr/bin/iconv
/usr/bin/ldd
/usr/bin/cache_restore
/usr/bin/udiskie
/usr/bin/unix2dos
/usr/bin/t1reencode
/usr/bin/epstopdf
/usr/bin/idle3
...
```

## Размеры файлов в каталоге

> **ПРЕДУПРЕЖДЕНИЕ**
>
> Сами каталоги также имеют размер! Поэтому вам может понадобиться проверить, является ли путь файлом или каталогом, используя методы, описанные в предыдущем разделе.

Использование `pathlib` в \*nix:

```python
from pathlib import Path

total_size = 0
for sub_path in Path('/usr/bin').iterdir():
    total_size += sub_path.stat().st_size

print(total_size)
```

```output
1903178911
```

## Копирование файлов и папок

Модуль `shutil` предоставляет функции для копирования файлов, а также целых папок.

```python
import shutil

shutil.copy('/tmp/spam.txt', '/tmp/delicious')
```

```output
/tmp/delicious/spam.txt
```

```python
shutil.copy('/tmp/eggs.txt', '/tmp/delicious/eggs2.txt')
```

```output
/tmp/delicious/eggs2.txt
```

:::quiz cheatsheet-file-directory-path-4
Какую функцию следует использовать для копирования всего дерева каталогов, включая все подкаталоги и файлы?

- [ ] `shutil.copy()`
- [ ] `Path.copy()`
- [ ] `os.copy()`
- [x] `shutil.copytree()`

Функция `shutil.copytree()` рекурсивно копирует все дерево каталогов, в то время как `shutil.copy()` копирует только один файл.
:::

В то время как `shutil.copy()` скопирует один файл, `shutil.copytree()` скопирует всю папку и каждый содержащийся в ней каталог и файл:

```python
import shutil

shutil.copytree('/tmp/bacon', '/tmp/bacon_backup')
```

```output
/tmp/bacon_backup
```

## Перемещение и переименование

```python
import shutil

shutil.move('/tmp/bacon.txt', '/tmp/eggs')
```

```output
/tmp/eggs/bacon.txt
```

В пути назначения также может быть указано имя файла. В следующем примере исходный файл перемещается и переименовывается:

```python
shutil.move('/tmp/bacon.txt', '/tmp/eggs/new_bacon.txt')
```

```output
/tmp/eggs/new_bacon.txt
```

Если папки eggs не существует, то `move()` переименует bacon.txt в файл с именем eggs:

```python
shutil.move('/tmp/bacon.txt', '/tmp/eggs')
```

```output
/tmp/eggs
```

## Удаление файлов и папок

- Вызов `Path.unlink()` удалит файл по указанному пути.
- Вызов `Path.rmdir()` удалит папку по указанному пути. Эта папка должна быть пуста от каких-либо файлов или папок.
- Вызов `shutil.rmtree(path)` удалит папку по указанному пути, а также все содержащиеся в ней файлы и папки.

:::quiz cheatsheet-file-directory-path-5
Какой метод может удалить непустой каталог и все его содержимое?

- [ ] `Path.rmdir()`
- [x] `shutil.rmtree()`
- [ ] `Path.unlink()`
- [ ] `os.remove()`

Функция `shutil.rmtree()` может рекурсивно удалять каталог и все его содержимое. `Path.rmdir()` работает только с пустыми каталогами.
:::

## Обход дерева каталогов

Объект `Path` имеет метод `rglob()` для рекурсивной итерации по файлам и каталогам.

```python
from pathlib import Path

p = Path('/tmp/delicious')
for i in p.rglob('*'):
    print(i)
```

```output
/tmp/delicious/cats
/tmp/delicious/walnut
/tmp/delicious/spam.txt
/tmp/delicious/cats/catnames.txt
/tmp/delicious/cats/zophie.jpg
/tmp/delicious/walnut/waffles
/tmp/delicious/walnut/waffles/butter.txt
```

## Связанные ссылки

- [Чтение и запись файлов](/cheatsheet/reading-and-writing-files)
- [10 основных операций с файловой системой, которые должен знать каждый разработчик](/blog/python-pathlib-essentials)
- [open()](/builtin/open)

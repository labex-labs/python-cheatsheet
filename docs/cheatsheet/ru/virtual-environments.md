---
title: 'Виртуальные среды Python - Справочник по Python'
description: 'Виртуальная среда используется для тестирования кода Python в изолированных окружениях и для предотвращения заполнения базовой установки Python библиотеками, которые могут понадобиться только для одного проекта.'
labUrl: 'https://labex.io/ru/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# Виртуальное окружение

Использование Виртуального Окружения заключается в тестировании кода Python в инкапсулированных средах, а также в избежании заполнения базовой установки Python библиотеками, которые мы можем использовать только для одного проекта.

## venv

`venv` — это стандартный библиотечный модуль для создания виртуальных окружений в Python 3.3+. Он встроен в Python, поэтому установка не требуется.

1. Создание виртуального окружения

```bash
python -m venv venv
```

Или в некоторых системах:

```bash
python3 -m venv venv
```

Это создает каталог `venv` в вашей текущей папке, содержащий виртуальное окружение.

:::quiz cheatsheet-virtual-environments-1
Какая команда используется для создания виртуального окружения с помощью `venv`?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

Команда `python -m venv venv` создает виртуальное окружение. Флаг `-m` запускает модуль venv, а `venv` в конце — это имя каталога для создания.
:::

2. Активация виртуального окружения

В Linux/macOS:

```bash
source venv/bin/activate
```

В Windows:

```bash
venv\Scripts\activate
```

После активации в начале вашей командной строки появится `(venv)`, указывающее на то, что виртуальное окружение активно.

:::quiz cheatsheet-virtual-environments-2
Как активировать виртуальное окружение в Linux/macOS?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

В Linux/macOS вы активируете виртуальное окружение с помощью `source venv/bin/activate`. В Windows вы бы использовали `venv\Scripts\activate`.
:::

3. Установка пакетов

При активированном виртуальном окружении устанавливайте пакеты с помощью pip:

```bash
pip install package_name
```

Установленные пакеты будут специфичны для этого виртуального окружения.

4. Деактивация виртуального окружения

Чтобы выйти из виртуального окружения:

```bash
deactivate
```

Префикс `(venv)` исчезнет из вашей командной строки.

:::quiz cheatsheet-virtual-environments-3
Какова основная цель использования виртуального окружения?

- [x] Изолировать зависимости проекта и избежать заполнения базовой установки Python
- [ ] Заставить Python работать быстрее
- [ ] Шифровать код Python
- [ ] Компилировать Python в машинный код

Виртуальные окружения позволяют тестировать код Python в инкапсулированных средах и избегать заполнения базовой установки Python библиотеками, которые могут использоваться только для одного проекта. Это помогает управлять зависимостями для каждого проекта.
:::

## virtualenv

1. Установка virtualenv

```bash
pip install virtualenv
```

1. Установка virtualenvwrapper-win (Windows)

```bash
pip install virtualenvwrapper-win
```

Использование:

1. Создание виртуального окружения с именем `HelloWorld`

```bash
mkvirtualenv HelloWorld
```

Все, что мы установим сейчас, будет специфично для этого проекта. И доступно для проектов, которые мы подключаем к этому окружению.

1. Установка каталога проекта

Чтобы связать наше виртуальное окружение с текущим рабочим каталогом, мы просто вводим:

```bash
setprojectdir .
```

1. Деактивация

Чтобы перейти к чему-то другому в командной строке, введите `deactivate` для деактивации вашего окружения.

```bash
deactivate
```

Обратите внимание, как исчезают скобки.

1. Workon

Откройте командную строку и введите `workon HelloWorld`, чтобы активировать окружение и перейти в корневую папку вашего проекта

```bash
workon HelloWorld
```

## Poetry

Создайте проект с [Poetry](https://python-poetry.org/docs/). Добавьте инструменты тестирования в группу разработки. Сохраните `pyproject.toml` и `poetry.lock` в репозитории, чтобы коллеги могли выполнить `poetry install`.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

Узнайте путь к интерпретатору из каталога проекта. В VS Code выполните `Python: Select Interpreter` и выберите этот путь. После добавления тестов запустите их последней командой.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **С [веб-сайта Pipenv](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv — это инструмент, который стремится привнести лучшее из всех миров упаковки (bundler, composer, npm, cargo, yarn и т. д.) в мир Python. Windows является первоклассным гражданином в нашем мире.

1. Установка pipenv

```bash
pip install pipenv
```

2. Перейдите в каталог вашего проекта и установите пакеты для вашего проекта

```bash
cd my_project
pipenv install <package>
```

Pipenv установит ваш пакет и создаст для вас файл Pipfile в каталоге вашего проекта. Pipfile используется для отслеживания зависимостей, необходимых вашему проекту, на случай, если вам потребуется их переустановить.

3. Удаление пакетов

```bash
pipenv uninstall <package>
```

4. Активация виртуального окружения, связанного с вашим проектом Python

```bash
pipenv shell
```

5. Выход из виртуального окружения

```bash
exit
```

Найдите больше информации и видео на [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) — еще один популярный инструмент для управления пакетами Python.**
>
> Где обмениваются пакетами, ноутбуками, проектами и окружениями. Ваше место для бесплатного публичного хостинга пакетов conda.

Использование:

1. Создание виртуального окружения

```bash
conda create -n HelloWorld
```

2. Чтобы использовать виртуальное окружение, активируйте его:

```bash
conda activate HelloWorld
```

Все, что будет установлено сейчас, будет специфично для проекта HelloWorld

3. Выход из виртуального окружения

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) создаёт окружение по мере необходимости. Добавляйте зависимости через `uv add` и запускайте команды в окружении через `uv run`.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Сохраните `pyproject.toml` и `uv.lock` в репозитории. После клонирования `uv sync --locked` восстановит окружение или сообщит об ошибке, если файл блокировки устарел.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

Для отдельного скрипта укажите версию Python и зависимости в самом файле. Выполните команды в пустой папке.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Соответствующие ссылки

- [Упаковка](/cheatsheet/packaging)
- [import()](/builtin/import)

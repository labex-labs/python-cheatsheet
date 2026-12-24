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

> **С [веб-сайта Poetry](https://python-poetry.org/)**
>
> Poetry — это инструмент для управления зависимостями и упаковки в Python. Он позволяет объявить библиотеки, от которых зависит ваш проект, и будет управлять ими (устанавливать/обновлять) за вас.

1. Установка Poetry

```bash
pip install --user poetry
```

2. Создание нового проекта

```bash
poetry new my-project
```

Это создаст каталог my-project:

```plaintext
my-project
├── pyproject.toml
├── README.rst
├── poetry_demo
│   └── __init__.py
└── tests
    ├── __init__.py
    └── test_poetry_demo.py
```

Файл pyproject.toml будет оркестровать ваш проект и его зависимости:

```toml
[tool.poetry]
name = "my-project"
version = "0.1.0"
description = ""
authors = ["your name <your@mail.com>"]

[tool.poetry.dependencies]
python = "*"

[tool.poetry.dev-dependencies]
pytest = "^3.4"
```

3. Пакеты

Чтобы добавить зависимости в ваш проект, вы можете указать их в разделе tool.poetry.dependencies:

```toml
[tool.poetry.dependencies]
pendulum = "^1.4"
```

Кроме того, вместо ручного изменения файла pyproject.toml вы можете использовать команду add, и она автоматически найдет подходящее ограничение версии.

```bash
poetry add pendulum
```

Чтобы установить зависимости, перечисленные в pyproject.toml:

```bash
poetry install
```

Чтобы удалить зависимости:

```bash
poetry remove pendulum
```

Для получения дополнительной информации ознакомьтесь с [документацией](https://poetry.eustace.io/docs/) или прочтите здесь:

- [Python projects with Poetry and VSCode. Part 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Python projects with Poetry and VSCode. Part 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Python projects with Poetry and VSCode. Part 3](/blog/python-projects-with-poetry-and-vscode-part-3)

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

## UV

> **Из [документации UV](https://docs.astral.sh/uv/)**
>
> UV — это чрезвычайно быстрый установщик и решатель пакетов Python, разработанный как прямая замена рабочим процессам pip и pip-tools. UV в 10-100 раз быстрее, чем pip, и обеспечивает унифицированное управление пакетами, создание виртуальных окружений и управление версиями Python.

1. Установка UV

```bash
# Использование curl (Linux/macOS)
curl -LsSf https://astral.sh/uv/install.sh | sh

# Использование pip или pipx
pip install uv
```

2. Создание нового проекта с виртуальным окружением

```bash
uv init my-project
cd my-project
```

3. Добавление зависимостей

```bash
uv add requests
```

4. Запуск команд в окружении проекта

```bash
uv run python script.py
```

5. Ручная активация виртуального окружения (необязательно)

```bash
source .venv/bin/activate  # Linux/macOS
.venv\Scripts\activate     # Windows
```

UV автоматически управляет виртуальными окружениями, версиями Python и зависимостями с исключительной скоростью и удобством.

## Соответствующие ссылки

- [Упаковка](/cheatsheet/packaging)
- [Python projects with Poetry and VSCode. Part 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Python projects with Poetry and VSCode. Part 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Python projects with Poetry and VSCode. Part 3](/blog/python-projects-with-poetry-and-vscode-part-3)
- [UV: The Lightning-Fast Python Package Manager](/blog/python-uv-package-manager)
- [import()](/builtin/import)

---
title: Python Virtual environments - Python Cheat Sheet
description: "Create isolated Python environments for project dependencies. Compare venv, virtualenv, Poetry, Pipenv, Anaconda and uv commands."
labUrl: https://labex.io/labs/python-python-virtual-environments-633669?course=python-cheatsheet
---

# Virtual Environment

The use of a Virtual Environment is to test python code in encapsulated environments, and to also avoid filling the base Python installation with libraries we might use for only one project.

## venv

`venv` is the standard library module for creating virtual environments in Python 3.3+. It's built into Python, so no installation is required.

1. Create a virtual environment

```bash
python -m venv venv
```

Or on some systems:

```bash
python3 -m venv venv
```

This creates a `venv` directory in your current folder containing the virtual environment.

:::quiz cheatsheet-virtual-environments-1
What command is used to create a virtual environment using `venv`?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

The command `python -m venv venv` creates a virtual environment. The `-m` flag runs the venv module, and `venv` at the end is the name of the directory to create.
:::

2. Activate the virtual environment

On Linux/macOS:

```bash
source venv/bin/activate
```

On Windows:

```bash
venv\Scripts\activate
```

Once activated, you'll see `(venv)` at the beginning of your command prompt, indicating the virtual environment is active.

:::quiz cheatsheet-virtual-environments-2
How do you activate a virtual environment on Linux/macOS?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

On Linux/macOS, you activate a virtual environment using `source venv/bin/activate`. On Windows, you would use `venv\Scripts\activate`.
:::

3. Install packages

With the virtual environment activated, install packages using pip:

```bash
pip install package_name
```

Packages installed will be specific to this virtual environment.

4. Deactivate the virtual environment

To exit the virtual environment:

```bash
deactivate
```

The `(venv)` prefix will disappear from your command prompt.

:::quiz cheatsheet-virtual-environments-3
What is the main purpose of using a virtual environment?

- [x] To isolate project dependencies and avoid filling the base Python installation
- [ ] To make Python run faster
- [ ] To encrypt Python code
- [ ] To compile Python to machine code

Virtual environments allow you to test Python code in encapsulated environments and avoid filling the base Python installation with libraries that might only be used for one project. This helps manage dependencies per project.
:::

## virtualenv

1. Install virtualenv

```bash
pip install virtualenv
```

1. Install virtualenvwrapper-win (Windows)

```bash
pip install virtualenvwrapper-win
```

Usage:

1. Make a Virtual Environment named `HelloWorld`

```bash
mkvirtualenv HelloWorld
```

Anything we install now will be specific to this project. And available to the projects we connect to this environment.

1. Set Project Directory

To bind our virtualenv with our current working directory we simply enter:

```bash
setprojectdir .
```

1. Deactivate

To move onto something else in the command line type `deactivate` to deactivate your environment.

```bash
deactivate
```

Notice how the parenthesis disappear.

1. Workon

Open up the command prompt and type `workon HelloWorld` to activate the environment and move into your root project folder

```bash
workon HelloWorld
```

## Poetry

Create a project with [Poetry](https://python-poetry.org/docs/). Keep test tools in the development group. Commit `pyproject.toml` and `poetry.lock` so collaborators can run `poetry install`.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

In the project folder, get the interpreter path. In VS Code, run `Python: Select Interpreter` and select that path. Run the last command once you have tests.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **From [Pipenv website](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv is a tool that aims to bring the best of all packaging worlds (bundler, composer, npm, cargo, yarn, etc.) to the Python world. Windows is a first-class citizen, in our world.

1. Install pipenv

```bash
pip install pipenv
```

2. Enter your Project directory and install the Packages for your project

```bash
cd my_project
pipenv install <package>
```

Pipenv will install your package and create a Pipfile for you in your project's directory. The Pipfile is used to track which dependencies your project needs in case you need to re-install them.

3.  Uninstall Packages

```bash
pipenv uninstall <package>
```

4. Activate the Virtual Environment associated with your Python project

```bash
pipenv shell
```

5. Exit the Virtual Environment

```bash
exit
```

Find more information and a video in [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) is another popular tool to manage python packages.**
>
> Where packages, notebooks, projects and environments are shared. Your place for free public conda package hosting.

Usage:

1. Make a Virtual Environment

```bash
conda create -n HelloWorld
```

2. To use the Virtual Environment, activate it by:

```bash
conda activate HelloWorld
```

Anything installed now will be specific to the project HelloWorld

3.  Exit the Virtual Environment

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) creates the project environment on demand. Use `uv add` for dependencies and `uv run` to run a command in that environment.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Commit `pyproject.toml` and `uv.lock`. After cloning, `uv sync --locked` restores the environment and fails if the lockfile needs an update.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

For a standalone script, store the Python version and dependencies in the file itself. Run these commands in an empty folder.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Relevant links

- [Packaging](/cheatsheet/packaging)
- [import()](/builtin/import)

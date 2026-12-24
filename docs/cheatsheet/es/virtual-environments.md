---
title: 'Entornos Virtuales de Python - Hoja de Trucos de Python'
description: 'El uso de un Entorno Virtual es para probar código Python en entornos encapsulados y también para evitar llenar la instalación base de Python con librerías que podríamos usar para un solo proyecto.'
labUrl: 'https://labex.io/es/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# Entorno Virtual

El uso de un Entorno Virtual es para probar código python en entornos encapsulados, y también para evitar llenar la instalación base de Python con librerías que podríamos usar solo para un proyecto.

## venv

`venv` es el módulo de la librería estándar para crear entornos virtuales en Python 3.3+. Está integrado en Python, por lo que no requiere instalación.

1. Crear un entorno virtual

```bash
python -m venv venv
```

O en algunos sistemas:

```bash
python3 -m venv venv
```

Esto crea un directorio `venv` en tu carpeta actual que contiene el entorno virtual.

:::quiz cheatsheet-virtual-environments-1
¿Qué comando se utiliza para crear un entorno virtual usando `venv`?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

El comando `python -m venv venv` crea un entorno virtual. El flag `-m` ejecuta el módulo venv, y `venv` al final es el nombre del directorio a crear.
:::

2. Activar el entorno virtual

En Linux/macOS:

```bash
source venv/bin/activate
```

En Windows:

```bash
venv\Scripts\activate
```

Una vez activado, verás `(venv)` al principio de tu símbolo del sistema, indicando que el entorno virtual está activo.

:::quiz cheatsheet-virtual-environments-2
¿Cómo se activa un entorno virtual en Linux/macOS?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

En Linux/macOS, se activa un entorno virtual usando `source venv/bin/activate`. En Windows, se usaría `venv\Scripts\activate`.
:::

3. Instalar paquetes

Con el entorno virtual activado, instala paquetes usando pip:

```bash
pip install package_name
```

Los paquetes instalados serán específicos de este entorno virtual.

4. Desactivar el entorno virtual

Para salir del entorno virtual:

```bash
deactivate
```

El prefijo `(venv)` desaparecerá de tu símbolo del sistema.

:::quiz cheatsheet-virtual-environments-3
¿Cuál es el propósito principal de usar un entorno virtual?

- [x] Aislar las dependencias del proyecto y evitar llenar la instalación base de Python
- [ ] Hacer que Python se ejecute más rápido
- [ ] Cifrar código Python
- [ ] Compilar Python a código máquina

Los entornos virtuales te permiten probar código Python en entornos encapsulados y evitar llenar la instalación base de Python con librerías que podrían usarse solo para un proyecto. Esto ayuda a gestionar dependencias por proyecto.
:::

## virtualenv

1. Instalar virtualenv

```bash
pip install virtualenv
```

1. Instalar virtualenvwrapper-win (Windows)

```bash
pip install virtualenvwrapper-win
```

Uso:

1. Crear un Entorno Virtual llamado `HelloWorld`

```bash
mkvirtualenv HelloWorld
```

Cualquier cosa que instalemos ahora será específica para este proyecto. Y estará disponible para los proyectos que conectemos a este entorno.

1. Establecer Directorio del Proyecto

Para vincular nuestro virtualenv con nuestro directorio de trabajo actual, simplemente ingresamos:

```bash
setprojectdir .
```

1. Desactivar

Para pasar a otra cosa en la línea de comandos, escribe `deactivate` para desactivar tu entorno.

```bash
deactivate
```

Nota cómo desaparecen los paréntesis.

1. Workon

Abre el símbolo del sistema y escribe `workon HelloWorld` para activar el entorno y moverte a la carpeta raíz de tu proyecto

```bash
workon HelloWorld
```

## Poetry

Crea un proyecto con [Poetry](https://python-poetry.org/docs/). Añade las herramientas de prueba al grupo de desarrollo. Guarda `pyproject.toml` y `poetry.lock` en el repositorio para que el equipo pueda ejecutar `poetry install`.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

Obtén la ruta del intérprete en la carpeta del proyecto. En VS Code, ejecuta `Python: Select Interpreter` y elige esa ruta. Usa el último comando cuando tengas pruebas.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **Desde [sitio web de Pipenv](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv es una herramienta que tiene como objetivo traer lo mejor de todos los mundos de empaquetado (bundler, composer, npm, cargo, yarn, etc.) al mundo de Python. Windows es un ciudadano de primera clase, en nuestro mundo.

1. Instalar pipenv

```bash
pip install pipenv
```

2. Entra en el directorio de tu Proyecto e instala los Paquetes para tu proyecto

```bash
cd my_project
pipenv install <package>
```

Pipenv instalará tu paquete y creará un Pipfile para ti en el directorio de tu proyecto. El Pipfile se utiliza para rastrear qué dependencias necesita tu proyecto en caso de que necesites reinstalarlas.

3. Desinstalar Paquetes

```bash
pipenv uninstall <package>
```

4. Activar el Entorno Virtual asociado con tu proyecto Python

```bash
pipenv shell
```

5. Salir del Entorno Virtual

```bash
exit
```

Encuentra más información y un video en [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) es otra herramienta popular para gestionar paquetes de python.**
>
> Donde se comparten paquetes, notebooks, proyectos y entornos. Tu lugar para el alojamiento público gratuito de paquetes conda.

Uso:

1. Crear un Entorno Virtual

```bash
conda create -n HelloWorld
```

2. Para usar el Entorno Virtual, actívalo mediante:

```bash
conda activate HelloWorld
```

Cualquier cosa instalada ahora será específica para el proyecto HelloWorld

3. Salir del Entorno Virtual

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) crea el entorno cuando hace falta. Usa `uv add` para añadir dependencias y `uv run` para ejecutar comandos en ese entorno.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Guarda `pyproject.toml` y `uv.lock` en el repositorio. Tras clonarlo, `uv sync --locked` restaura el entorno y falla si el archivo de bloqueo requiere cambios.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

En un script independiente, guarda la versión de Python y las dependencias en el propio archivo. Ejecuta estos comandos en una carpeta vacía.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Enlaces relevantes

- [Empaquetado](/cheatsheet/packaging)
- [import()](/builtin/import)

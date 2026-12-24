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

> **Desde [sitio web de Poetry](https://python-poetry.org/)**
>
> Poetry es una herramienta para la gestión de dependencias y el empaquetado en Python. Te permite declarar las librerías de las que depende tu proyecto y las gestionará (instalará/actualizará) por ti.

1. Instalar Poetry

```bash
pip install --user poetry
```

2. Crear un nuevo proyecto

```bash
poetry new my-project
```

Esto creará un directorio my-project:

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

El archivo pyproject.toml orquestará tu proyecto y sus dependencias:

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

3. Paquetes

Para añadir dependencias a tu proyecto, puedes especificarlas en la sección tool.poetry.dependencies:

```toml
[tool.poetry.dependencies]
pendulum = "^1.4"
```

Además, en lugar de modificar el archivo pyproject.toml manualmente, puedes usar el comando add y automáticamente encontrará una restricción de versión adecuada.

```bash
poetry add pendulum
```

Para instalar las dependencias listadas en pyproject.toml:

```bash
poetry install
```

Para eliminar dependencias:

```bash
poetry remove pendulum
```

Para más información, consulta la [documentación](https://poetry.eustace.io/docs/) o lee aquí:

- [Proyectos Python con Poetry y VSCode. Parte 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Proyectos Python con Poetry y VSCode. Parte 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Proyectos Python con Poetry y VSCode. Parte 3](/blog/python-projects-with-poetry-and-vscode-part-3)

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

## UV

> **Desde [Documentación de UV](https://docs.astral.sh/uv/)**
>
> UV es un instalador y resolvedor de paquetes de Python extremadamente rápido, diseñado como un reemplazo directo para los flujos de trabajo de pip y pip-tools. UV es entre 10 y 100 veces más rápido que pip y proporciona gestión unificada de paquetes, creación de entornos virtuales y gestión de versiones de Python.

1. Instalar UV

```bash
# Usando curl (Linux/macOS)
curl -LsSf https://astral.sh/uv/install.sh | sh

# Usando pip o pipx
pip install uv
```

2. Crear un nuevo proyecto con entorno virtual

```bash
uv init my-project
cd my-project
```

3. Añadir dependencias

```bash
uv add requests
```

4. Ejecutar comandos en el entorno del proyecto

```bash
uv run python script.py
```

5. Activar el entorno virtual manualmente (opcional)

```bash
source .venv/bin/activate  # Linux/macOS
.venv\Scripts\activate     # Windows
```

UV gestiona automáticamente los entornos virtuales, las versiones de Python y las dependencias con una velocidad y conveniencia excepcionales.

## Enlaces relevantes

- [Empaquetado](/cheatsheet/packaging)
- [Proyectos Python con Poetry y VSCode. Parte 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Proyectos Python con Poetry y VSCode. Parte 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Proyectos Python con Poetry y VSCode. Parte 3](/blog/python-projects-with-poetry-and-vscode-part-3)
- [UV: El Gestor de Paquetes Python Ultrarrápido](/blog/python-uv-package-manager)
- [import()](/builtin/import)

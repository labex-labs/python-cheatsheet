---
title: 'Python JSON y YAML - Hoja de Trucos de Python'
description: 'JSON (Notación de Objetos JavaScript) es un formato ligero para almacenar y transportar datos. Se usa frecuentemente al enviar datos desde un servidor a una página web.'
labUrl: 'https://labex.io/es/labs/python-python-json-and-yaml-633659?course=python-cheatsheet'
---

# JSON y YAML

## JSON

JSON significa JavaScript Object Notation y es un formato ligero para almacenar y transportar datos. JSON se utiliza a menudo cuando los datos se envían desde un servidor a una página web.

```python
# Read JSON file: json.load() parses JSON from file object
import json
with open("filename.json", "r") as f:  # Abrir archivo en modo lectura
    content = json.load(f)  # Analizar JSON y devolver dict/lista de Python
```

Escribir un archivo JSON con:

```python
# Write JSON file: json.dump() writes Python object as JSON
import json

content = {"name": "Joe", "age": 20}
with open("filename.json", "w") as f:  # Abrir archivo en modo escritura
    json.dump(content, f, indent=2)  # Escribir JSON con sangría de 2 espacios
```

:::quiz cheatsheet-json-yaml-1
¿Qué función se utiliza para escribir un diccionario de Python en un archivo JSON?

- [ ] `json.write()`
- [x] `json.dump()`
- [ ] `json.save()`
- [ ] `json.export()`

La función `json.dump()` escribe un objeto de Python (como un diccionario) en un archivo JSON. `json.load()` se utiliza para leer archivos JSON.
:::

## YAML

En comparación con JSON, YAML permite una mantenibilidad humana mucho mejor y da la capacidad de añadir comentarios. Es una opción conveniente para archivos de configuración que un humano tendrá que editar.

Hay dos bibliotecas principales que permiten el acceso a archivos YAML:

- [PyYaml](https://pypi.python.org/pypi/PyYAML)
- [Ruamel.yaml](https://pypi.python.org/pypi/ruamel.yaml)

Instálalas usando `pip install` en tu entorno virtual.

La primera es más fácil de usar, pero la segunda, Ruamel, implementa mucho mejor la especificación YAML y permite, por ejemplo, modificar un contenido YAML sin alterar los comentarios.

Abrir un archivo YAML con:

```python
# Read YAML file using ruamel.yaml library
from ruamel.yaml import YAML

with open("filename.yaml") as f:
    yaml=YAML()  # Crear instancia de analizador YAML
    yaml.load(f)  # Analizar YAML y devolver dict/lista de Python
```

:::quiz cheatsheet-json-yaml-2
¿Cuál es una ventaja de YAML sobre JSON?

- [ ] Los archivos YAML son más pequeños
- [ ] YAML se analiza más rápido
- [x] YAML permite comentarios y es más legible para humanos
- [ ] YAML está integrado en Python

YAML permite comentarios y es más legible para humanos que JSON, lo que lo convierte en una opción conveniente para archivos de configuración que los humanos necesitan editar.
:::

## Anyconfig

[Anyconfig](https://pypi.python.org/pypi/anyconfig) es un paquete muy útil que permite abstraer completamente el formato subyacente del archivo de configuración. Permite cargar un diccionario de Python desde JSON, YAML, TOML, y otros.

Instálalo con:

```bash
pip install anyconfig
```

Uso:

```python
# anyconfig: load configuration files in various formats (JSON, YAML, TOML, etc.)
import anyconfig
conf1 = anyconfig.load("/path/to/foo/conf.d/a.yml")  # Auto-detecta el formato
```

:::quiz cheatsheet-json-yaml-3
¿Qué permite hacer la librería anyconfig?

- [x] Cargar archivos de configuración en varios formatos (JSON, YAML, TOML) sin especificar el formato
- [ ] Convertir entre diferentes formatos de configuración
- [ ] Validar la sintaxis de los archivos de configuración
- [ ] Cifrar archivos de configuración

La librería anyconfig abstrae el formato subyacente del archivo de configuración, permitiéndole cargar diccionarios de Python desde JSON, YAML, TOML y otros formatos sin necesidad de saber qué formato se está utilizando.
:::

## Enlaces relevantes

- [Lectura y Escritura de Archivos](/cheatsheet/reading-and-writing-files)
- [Diccionarios de Python](/cheatsheet/dictionaries)
- [El Módulo json](/modules/json-module)
- [10 Operaciones Esenciales del Sistema de Archivos que Todo Desarrollador Debe Conocer](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [dict()](/builtin/dict)

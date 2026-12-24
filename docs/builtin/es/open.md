---
title: 'Función integrada open() de Python - Hoja de trucos de Python'
description: 'Abre un archivo y devuelve un objeto de archivo correspondiente. Si el archivo no se puede abrir, se genera un OSError. Consulte Lectura y escritura de archivos para obtener más ejemplos de cómo usar esta función.'
---

# Función incorporada open() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#open)**
>
> Abre un archivo y devuelve un objeto de archivo correspondiente. Si el archivo no se puede abrir, se genera un OSError. Consulte [Lectura y Escritura de Archivos](/cheatsheet/file-directory-path) para obtener más ejemplos de cómo usar esta función.

## Introducción

La función `open()` en Python se utiliza para abrir un archivo y devuelve un objeto de archivo. Es la forma estándar de interactuar con archivos en su sistema. Puede especificar el modo para abrir el archivo, como lectura, escritura o anexar.

## Ejemplos

```python
# Abre un archivo completamente nuevo (el modo 'x' generará un error si ya existe)
spam = open('spam.txt', mode='x')
spam.write('Mi primera línea\n\n')
spam.close()
```

```python
# Anexa al archivo y lo cierra automáticamente después
with open('spam.txt', mode='a') as spam:
    spam.write('Mi segunda línea')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
Mi primera línea

Mi segunda línea
```

## Enlaces relevantes

- [Hoja de trucos: Lectura y Escritura de Archivos](/cheatsheet/reading-and-writing-files)
- [Hoja de trucos: Ruta de Archivo y Directorio](/cheatsheet/file-directory-path)
- [Hoja de trucos: Gestores de Contexto (declaración with)](/cheatsheet/context-manager)
- [Blog: Fundamentos de Pathlib](/blog/python-pathlib-essentials)
- [Módulo: os](/modules/os-module)
- [Módulo: pathlib](/modules/pathlib-module)

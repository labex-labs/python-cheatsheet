---
title: 'Lectura y escritura de archivos - Hoja de trucos de Python'
description: "Para leer/escribir en un archivo en Python, querrás usar la declaración 'with', que cerrará el archivo automáticamente, gestionando los recursos disponibles."
labUrl: 'https://labex.io/es/labs/python-python-reading-and-writing-files-633663?course=python-cheatsheet'
---

# Lectura y Escritura de Archivos

Para obtener una mirada más profunda a la manipulación de rutas de archivos y directorios, consulte la página [Rutas de Archivos y Directorios](/cheatsheet/file-directory-path).

## El proceso de lectura/escritura de archivos

Para leer/escribir en un archivo en Python, querrá usar la declaración `with`, que cerrará el archivo por usted cuando haya terminado, administrando los recursos disponibles.

## Abrir y leer archivos

La función `open` abre un archivo y devuelve un objeto de archivo correspondiente.

```python
# Leer archivo usando la declaración 'with': cierra automáticamente el archivo cuando termina
with open('/home/labex/project/hi.txt') as hello_file:
    hello_content = hello_file.read()  # Leer todo el contenido del archivo

hello_content
```

```output
'Hello World!'
```

:::quiz cheatsheet-reading-and-writing-files-1
¿Cuál es la principal ventaja de usar la declaración `with` al abrir archivos?

- [x] El archivo se cierra automáticamente cuando termina, incluso si ocurre un error
- [ ] Los archivos se abren más rápido
- [ ] Los archivos se pueden abrir en modo lectura y escritura simultáneamente
- [ ] Los archivos se comprimen automáticamente

La declaración `with` asegura que el archivo se cierre automáticamente cuando el bloque finaliza, incluso si ocurre una excepción. Esto ayuda a administrar los recursos adecuadamente.
:::

Alternativamente, puede usar el método _readlines()_ para obtener una lista de valores de cadena del archivo, una cadena por cada línea de texto:

```python
# método readlines(): devuelve una lista de cadenas, una por línea
with open('sonnet29.txt') as sonnet_file:
    sonnet_file.readlines()  # Devuelve una lista con cada línea como una cadena
```

```output
['When, in disgrace with fortune and men's eyes,\n',
 ' I all alone beweep my  outcast state,\n',
 "And trouble deaf heaven with my bootless cries,\n",
 "And look upon myself and curse my fate,']
```

También puede iterar a través del archivo línea por línea:

```python
# Iterar a través del archivo línea por línea (eficiente en memoria para archivos grandes)
with open('sonnet29.txt') as sonnet_file:
    for line in sonnet_file:  # El objeto archivo es iterable
        print(line, end='')  # Imprimir sin nueva línea extra
```

```output
When, in disgrace with fortune and men's eyes,
I all alone beweep my outcast state,
And trouble deaf heaven with my bootless cries,
And look upon myself and curse my fate,
```

## Escribir en archivos

```python
# Escribir en archivo: el modo 'w' sobrescribe el archivo existente
with open('bacon.txt', 'w') as bacon_file:  # 'w' = modo escritura
    bacon_file.write('Hello world!\n')  # Devuelve el número de caracteres escritos
```

```output
13
```

```python
# Añadir al archivo: el modo 'a' añade al archivo existente
with open('bacon.txt', 'a') as bacon_file:  # 'a' = modo añadir
    bacon_file.write('Bacon is not a vegetable.')
```

```output
25
```

```python
with open('bacon.txt') as bacon_file:
    content = bacon_file.read()

print(content)
```

```output
Hello world!
Bacon is not a vegetable.
```

:::quiz cheatsheet-reading-and-writing-files-2
¿Cuál es la diferencia entre abrir un archivo con el modo `'w'` y el modo `'a'`?

- [ ] `'w'` es para leer, `'a'` es para escribir
- [x] `'w'` sobrescribe el archivo, `'a'` añade contenido al archivo
- [ ] `'w'` es para Windows, `'a'` es para Apple
- [ ] No hay diferencia

El modo `'w'` abre el archivo para escritura y sobrescribe cualquier contenido existente. El modo `'a'` abre el archivo para añadir, agregando nuevo contenido al final del archivo.
:::

## Enlaces relevantes

- [Rutas de Archivos y Directorios](/cheatsheet/file-directory-path)
- [JSON y YAML](/cheatsheet/json-yaml)
- [10 Operaciones Esenciales del Sistema de Archivos que Todo Desarrollador Debe Conocer](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [print()](/builtin/print)

---
title: 'Función incorporada eval() de Python - Hoja de trucos de Python'
description: 'Los argumentos son una cadena y diccionarios opcionales de globales y locales. Si se proporcionan, globales debe ser un diccionario. Si se proporciona, locales puede ser cualquier objeto de mapeo.'
---

# Función incorporada Python eval()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#eval)**
>
> Los argumentos son una cadena y opcionalmente globals y locals. Si se proporcionan, globals debe ser un diccionario. Si se proporciona, locals puede ser cualquier objeto de mapeo.

## Introducción

La función `eval()` en Python es una función incorporada que analiza una cadena como una expresión de Python y la evalúa. Se puede utilizar para ejecutar código Python arbitrario a partir de una cadena, lo que puede ser a la vez potente y arriesgado. A menudo se utiliza en situaciones donde se necesita evaluar expresiones generadas dinámicamente, pero debe usarse con precaución debido a posibles vulnerabilidades de seguridad.

## Ejemplos

```python
eval('1 + 4')
```

```output
5
```

```python
eval('print("Hello World!")')
```

```output
Hello World!
```

```python
x = 10
eval('x == 10')
```

```output
True
```

La función `eval()` también se puede utilizar con la función [print()](/builtin/print) para mostrar la salida en la consola.

## Enlaces relevantes

- [`compile()`](/builtin/compile)
- [`exec()`](/builtin/exec)
- [`globals()`](/builtin/globals)
- [`locals()`](/builtin/locals)
- [Depuración](/cheatsheet/debugging)

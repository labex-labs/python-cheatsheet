---
title: 'Función incorporada format() de Python - Hoja de trucos de Python'
description: "Convierte un valor a una representación 'formateada', controlada por format_spec. La interpretación de format_spec dependerá del tipo del argumento value. [...]"
---

# Función incorporada format() de Python

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#format)**
>
> Convierte un valor a una representación "formateada", según lo controlado por format_spec. La interpretación de format_spec dependerá del tipo del argumento value. [...].

## Introducción

La función `format()` en Python es una función incorporada versátil que le permite crear cadenas formateadas. Proporciona una forma de incrustar valores en una cadena, controlar su alineación y especificar su presentación, como el número de decimales o el relleno.

La función [format()](/builtin/format) formatea un valor especificado en un formato especificado.

## Ejemplos

```python
name = 'Micheal'
company = 'Dunder Mifflin'

print("My name is {0} and I work for {1}.".format(name, company))

# Formatting string (faster and easier)
print(f"My name is {name} and I work for {company}.")
```

```output
My name is Micheal and I work for Dunder Mifflin.
My name is Micheal and I work for Dunder Mifflin.
```

## Enlaces relevantes

- [str()](/builtin/str/)
- [Formato de Cadenas (String Formatting)](/cheatsheet/string-formatting)
- [Manipulación de Cadenas (Manipulating Strings)](/cheatsheet/manipulating-strings)
- [print()](/builtin/print)

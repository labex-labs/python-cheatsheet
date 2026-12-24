---
title: 'Funciones integradas de Python - Hoja de trucos de Python'
description: 'El intérprete de Python tiene varias funciones y tipos integrados que siempre están disponibles.'
labUrl: 'https://labex.io/es/labs/python-python-built-in-functions-633648?course=python-cheatsheet'
---

# Funciones Integradas de Python

El intérprete de Python tiene una serie de funciones y tipos integrados que siempre están disponibles.

## Funciones Integradas de Python

| Función                                                              | Descripción                                                                                |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [abs()](/builtin/abs)                   | Devuelve el valor absoluto de un número.                                                   |
| [aiter()](/builtin/aiter)               | Devuelve un iterador asíncrono para un iterable asíncrono.                                 |
| [all()](/builtin/all)                   | Devuelve True si todos los elementos del iterable son verdaderos.                          |
| [any()](/builtin/any)                   | Devuelve True si algún elemento del iterable es verdadero.                                 |
| [ascii()](/builtin/ascii)               | Devuelve una cadena con una representación imprimible de un objeto.                        |
| [bin()](/builtin/bin)                   | Convierte un número entero a una cadena binaria.                                           |
| [bool()](/builtin/bool)                 | Devuelve un valor booleano.                                                                |
| [breakpoint()](/builtin/breakpoint)     | Te introduce en el depurador en el punto de llamada.                                       |
| [bytearray()](/builtin/bytearray)       | Devuelve un nuevo array de bytes.                                                          |
| [bytes()](/builtin/bytes)               | Devuelve un nuevo objeto "bytes".                                                          |
| [callable()](/builtin/callable)         | Devuelve True si el argumento del objeto es invocable, False si no lo es.                  |
| [chr()](/builtin/chr)                   | Devuelve la cadena que representa un carácter.                                             |
| [classmethod()](/builtin/classmethod)   | Transforma un método en un método de clase.                                                |
| [compile()](/builtin/compile)           | Compila el código fuente en un objeto de código o AST.                                     |
| [complex()](/builtin/complex)           | Devuelve un número complejo con el valor real + imag\*1j.                                  |
| [delattr()](/builtin/delattr)           | Elimina el atributo con nombre, siempre que el objeto lo permita.                          |
| [dict()](/builtin/dict)                 | Crea un nuevo diccionario.                                                                 |
| [dir()](/builtin/dir)                   | Devuelve la lista de nombres en el ámbito local actual.                                    |
| [divmod()](/builtin/divmod)             | Devuelve un par de números que consiste en su cociente y resto.                            |
| [enumerate()](/builtin/enumerate)       | Devuelve un objeto enumerate.                                                              |
| [eval()](/builtin/eval)                 | Evalúa y ejecuta una expresión.                                                            |
| [exec()](/builtin/exec)                 | Esta función soporta la ejecución dinámica de código Python.                               |
| [filter()](/builtin/filter)             | Construye un iterador a partir de un iterable y devuelve los elementos que son verdaderos. |
| [float()](/builtin/float)               | Devuelve un número de punto flotante a partir de un número o cadena.                       |
| [format()](/builtin/format)             | Convierte un valor a una representación "formateada".                                      |
| [frozenset()](/builtin/frozenset)       | Devuelve un nuevo objeto frozenset.                                                        |
| [getattr()](/builtin/getattr)           | Devuelve el valor del atributo con nombre del objeto.                                      |
| [globals()](/builtin/globals)           | Devuelve el diccionario que implementa el espacio de nombres del módulo actual.            |
| [hasattr()](/builtin/hasattr)           | Devuelve True si el objeto tiene el atributo con nombre.                                   |
| [hash()](/builtin/hash)                 | Devuelve el valor hash del objeto.                                                         |
| [help()](/builtin/help)                 | Invoca el sistema de ayuda integrado.                                                      |
| [hex()](/builtin/hex)                   | Convierte un número entero a una cadena hexadecimal en minúsculas.                         |
| [id()](/builtin/id)                     | Devuelve la "identidad" de un objeto.                                                      |
| [input()](/builtin/input)               | Esta función toma una entrada y la convierte en una cadena.                                |
| [int()](/builtin/int)                   | Devuelve un objeto entero construido a partir de un número o cadena.                       |
| [isinstance()](/builtin/isinstance)     | Devuelve True si el argumento del objeto es una instancia de un objeto.                    |
| [issubclass()](/builtin/issubclass)     | Devuelve True si clase es una subclase de classinfo.                                       |
| [iter()](/builtin/iter)                 | Devuelve un objeto iterador.                                                               |
| [len()](/builtin/len)                   | Devuelve la longitud (el número de elementos) de un objeto.                                |
| [list()](/builtin/list)                 | En lugar de ser una función, list es un tipo de secuencia mutable.                         |
| [locals()](/builtin/locals)             | Actualiza y devuelve un diccionario con la tabla de símbolos local actual.                 |
| [map()](/builtin/map)                   | Devuelve un iterador que aplica la función a cada elemento del iterable.                   |
| [max()](/builtin/max)                   | Devuelve el elemento más grande en un iterable.                                            |
| [min()](/builtin/min)                   | Devuelve el elemento más pequeño en un iterable.                                           |
| [next()](/builtin/next)                 | Recupera el siguiente elemento del iterador.                                               |
| [object()](/builtin/object)             | Devuelve un nuevo objeto sin características.                                              |
| [oct()](/builtin/oct)                   | Convierte un número entero a una cadena octal.                                             |
| [open()](/builtin/open)                 | Abre un archivo y devuelve un objeto de archivo correspondiente.                           |
| [ord()](/builtin/ord)                   | Devuelve un entero que representa el punto de código Unicode de un carácter.               |
| [pow()](/builtin/pow)                   | Devuelve base elevado a la potencia exp.                                                   |
| [print()](/builtin/print)               | Imprime objetos en el archivo de flujo de texto.                                           |
| [property()](/builtin/property)         | Devuelve un atributo de propiedad.                                                         |
| [repr()](/builtin/repr)                 | Devuelve una cadena que contiene una representación imprimible de un objeto.               |
| [reversed()](/builtin/reversed)         | Devuelve un iterador inverso.                                                              |
| [round()](/builtin/round)               | Devuelve el número redondeado a la precisión de ndigits después del punto decimal.         |
| [set()](/builtin/set)                   | Devuelve un nuevo objeto set.                                                              |
| [setattr()](/builtin/setattr)           | Este es el complemento de getattr().                                                       |
| [slice()](/builtin/slice)               | Devuelve un objeto segmentado que representa un conjunto de índices.                       |
| [sorted()](/builtin/sorted)             | Devuelve una nueva lista ordenada a partir de los elementos del iterable.                  |
| [staticmethod()](/builtin/staticmethod) | Transforma un método en un método estático.                                                |
| [str()](/builtin/str)                   | Devuelve una versión str del objeto.                                                       |
| [sum()](/builtin/sum)                   | Suma start y los elementos de un iterable.                                                 |
| [super()](/builtin/super)               | Devuelve un objeto proxy que delega las llamadas a métodos a un padre o hermano.           |
| [tuple()](/builtin/tuple)               | En lugar de ser una función, es en realidad un tipo de secuencia inmutable.                |
| [type()](/builtin/type)                 | Devuelve el tipo de un objeto.                                                             |
| [vars()](/builtin/vars)                 | Devuelve el atributo dict para cualquier otro objeto con un atributo dict.                 |
| [zip()](/builtin/zip)                   | Itera sobre varios iterables en paralelo.                                                  |
| [**import**()](/builtin/import)         | Esta función es invocada por la declaración import.                                        |

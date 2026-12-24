---
title: 'Manejo de Excepciones en Python - Hoja de Trucos'
description: 'En Python, el manejo de excepciones es el proceso de responder a la ocurrencia de excepciones.'
labUrl: 'https://labex.io/es/labs/python-python-exception-handling-633656?course=python-cheatsheet'
---

# Manejo de Excepciones en Python

> **[Manejo de excepciones](https://en.wikipedia.org/wiki/Exception_handling)**
>
> En la computación y la programación de computadoras, el manejo de excepciones es el proceso de responder a la ocurrencia de excepciones, condiciones anómalas o excepcionales que requieren un procesamiento especial.

Python tiene muchas [excepciones incorporadas](https://docs.python.org/3/library/exceptions.html) que se generan cuando un programa encuentra un error, y la mayoría de las bibliotecas externas, como la popular [Requests](https://requests.readthedocs.io/en/latest), incluyen sus propias [excepciones personalizadas](https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions) con las que tendremos que lidiar.

## Manejo básico de excepciones

No se puede dividir por cero, eso es una verdad matemática, y si intentas hacerlo en Python, el intérprete generará la excepción incorporada [ZeroDivisionError](https://docs.python.org/3/library/exceptions.html#ZeroDivisionError):

```python
def divide(dividend , divisor):
    print(dividend / divisor)

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ZeroDivisionError: division by zero
```

Supongamos que no queremos que nuestro programa detenga su ejecución o muestre al usuario una salida que no entenderá. Digamos que queremos imprimir un mensaje útil y claro, entonces necesitamos **_manejar_** la excepción con las palabras clave `try` y `except`:

```python
# try-except: manejar excepciones con elegancia
def divide(dividend , divisor):
    try:  # Intenta ejecutar este código
        print(dividend / divisor)
    except ZeroDivisionError:  # Captura el tipo de excepción específico
        print('No se puede dividir por 0')

divide(dividend=10, divisor=5)
```

```output
2
```

```python
divide(dividend=10, divisor=0)
```

```output
No se puede dividir por 0
```

:::quiz cheatsheet-exception-handling-1
¿Qué palabras clave se utilizan para manejar excepciones en Python?

- [x] `try` y `except`
- [ ] `catch` y `handle`
- [ ] `error` y `rescue`
- [ ] `if` y `else`

Python usa `try` para marcar el código que podría generar una excepción, y `except` para manejar las excepciones específicas que ocurren.
:::

## Manejo de Múltiples excepciones usando un bloque de excepción

También puedes manejar múltiples excepciones en una sola línea como la siguiente sin la necesidad de crear múltiples bloques de excepción.

```python
# Manejar múltiples excepciones en un bloque except
def divide(dividend , divisor):
    try:
        if (dividend == 10):
          var = 'str' + 1  # Esto generará TypeError
        else:
          print(dividend / divisor)
    except (ZeroDivisionError, TypeError) as error:  # Capturar múltiples tipos de excepción
        print(error)  # Imprimir el mensaje de error

divide(dividend=20, divisor=5)
```

```output
4
```

```python
divide(dividend=10, divisor=5)
```

```output
can only concatenate str (not "int") to str
```

```python
divide(dividend=10, divisor=0)
```

```output
division by zero
```

:::quiz cheatsheet-exception-handling-2
¿Se pueden manejar múltiples tipos de excepción en un solo bloque `except`?

- [ ] No, debes usar bloques `except` separados para cada tipo de excepción
- [x] Sí, poniéndolos en una tupla como `except (Exception1, Exception2)`
- [ ] Sí, pero solo si están relacionados
- [ ] No, Python no soporta esto

Puedes manejar múltiples tipos de excepción en un solo bloque `except` poniéndolos en una tupla: `except (ZeroDivisionError, TypeError) as error:`
:::

## Código Finally en el manejo de excepciones

El código dentro de la sección `finally` siempre se ejecuta, sin importar si se ha generado una excepción o no:

```python
# Bloque finally: siempre se ejecuta independientemente de las excepciones
def divide(dividend , divisor):
    try:
        print(dividend / divisor)
    except ZeroDivisionError:
        print('No se puede dividir por 0')
    finally:  # Siempre se ejecuta, incluso si ocurre una excepción
        print('Ejecución finalizada')

divide(dividend=10, divisor=5)
```

```output
2.0
Ejecución finalizada
```

```python
divide(dividend=10, divisor=0)
```

```output
No se puede dividir por 0
Ejecución finalizada
```

:::quiz cheatsheet-exception-handling-3
¿Cuándo se ejecuta el bloque `finally`?

- [ ] Solo cuando ocurre una excepción
- [ ] Solo cuando no ocurre ninguna excepción
- [x] Siempre, independientemente de si ocurrió o no una excepción
- [ ] Nunca

El bloque `finally` siempre se ejecuta, haya ocurrido o no una excepción. Es útil para código de limpieza que debe ejecutarse independientemente del resultado.
:::

## Excepciones Personalizadas

Las excepciones personalizadas se inicializan creando una `class` que hereda de la clase base `Exception` de Python, y se generan usando la palabra clave `raise`:

```python
# Excepción personalizada: se crea heredando de la clase Exception
class MyCustomException(Exception):
    pass

raise MyCustomException  # Generar la excepción personalizada
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException
```

Para declarar un mensaje de excepción personalizado, puedes pasarlo como parámetro:

```python
class MyCustomException(Exception):
    pass

raise MyCustomException('Un mensaje personalizado para mi excepción personalizada')
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
__main__.MyCustomException: Un mensaje personalizado para mi excepción personalizada
```

Manejar una excepción personalizada es igual que cualquier otra:

```python
try:
    raise MyCustomException('Un mensaje personalizado para mi excepción personalizada')
except MyCustomException:
    print('Se generó mi excepción personalizada')
```

```output
Se generó mi excepción personalizada
```

:::quiz cheatsheet-exception-handling-4
¿Cómo se crea una excepción personalizada en Python?

- [x] Creando una clase que herede de la clase `Exception`
- [ ] Usando el decorador `@exception`
- [ ] Llamando a `Exception.create()`
- [ ] Importándola de un módulo especial

Las excepciones personalizadas se crean definiendo una clase que hereda de la clase base `Exception`. Luego puedes generarlas y manejarlas igual que las excepciones incorporadas.
:::

## Enlaces relevantes

- [Flujo de Control](/cheatsheet/control-flow)
- [breakpoint()](/builtin/breakpoint)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)

---
title: 'Función incorporada memoryview() de Python - Hoja de trucos de Python'
description: "Devuelve un objeto 'vista de memoria' creado a partir del argumento dado. Consulte Vistas de memoria para obtener más información."
---

# Función incorporada Python memoryview()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#memoryview)**
>
> Devuelve un objeto "vista de memoria" creado a partir del argumento dado. Consulte Vistas de memoria para obtener más información.

## Introducción

La función `memoryview()` crea un objeto de vista de memoria a partir de un argumento dado. Una vista de memoria le permite acceder a la memoria de otro objeto, como un objeto `[bytes](/builtin/bytes)` o `[bytearray](/builtin/bytearray)`, sin hacer una copia. Esto es muy eficiente para datos grandes, ya que evita la duplicación de memoria.

### Ejemplos

Así es como puede usar `memoryview()`:

```python
# Create a bytearray
data = bytearray(b'hello world')

# Create a memory view of the data
view = memoryview(data)

# Access the data through the view
print(view[0])  # ASCII for 'h'
print(view[6:11])  # a slice of the memory
print(view[6:11].tobytes())

# You can also modify the underlying data through the view
view[0] = 72  # ASCII for 'H'
print(data)
```

```output
104
<memory at 0x...>
b'world'
bytearray(b'Hello world')
```

## Enlaces relevantes

- [Blog: Tipos de datos de Python](/blog/python-data-types)
- [bytes()](/builtin/bytes)
- [bytearray()](/builtin/bytearray)

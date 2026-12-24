---
title: 'Función incorporada super() de Python - Hoja de trucos de Python'
description: 'Devuelve un objeto proxy que delega llamadas a métodos a una clase padre o hermana. Esto es útil para acceder a métodos heredados que han sido anulados en una clase.'
---

# Función incorporada Python super()

> **De la [documentación de Python 3](https://docs.python.org/3/library/functions.html#super)**
>
> Devuelve un objeto proxy que delega las llamadas a métodos a una clase padre o hermana. Esto es útil para acceder a métodos heredados que han sido anulados en una clase.

## Introducción

La función `super()` se utiliza para llamar a un método de una clase padre. Esto es particularmente útil en la herencia cuando se desea extender la funcionalidad de un método del padre sin anularlo por completo.

### Ejemplo

```python
class Parent:
    def greet(self):
        print("Hello from Parent")

class Child(Parent):
    def greet(self):
        # Call the parent's greet method
        super().greet()
        print("Hello from Child")

c = Child()
c.greet()
```

```output
Hello from Parent
Hello from Child
```

## Enlaces relevantes

- [Cheat Sheet: Conceptos básicos de OOP](/cheatsheet/oop-basics)
- [Cheat Sheet: Decoradores](/cheatsheet/decorators)
- [Cheat Sheet: Funciones](/cheatsheet/functions)
- [object()](/builtin/object)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)
- [classmethod()](/builtin/classmethod)
- [staticmethod()](/builtin/staticmethod)
- [property()](/builtin/property)

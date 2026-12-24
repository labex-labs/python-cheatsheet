---
title: 'Função Embutida super() em Python - Folha de Dicas Python'
description: 'Retorna um objeto proxy que delega chamadas de método a uma classe pai ou irmã. Isso é útil para acessar métodos herdados que foram substituídos em uma classe.'
---

# Função built-in super() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#super)**
>
> Retorna um objeto proxy que delega chamadas de método a uma classe pai ou irmã do tipo. Isso é útil para acessar métodos herdados que foram substituídos em uma classe.

## Introdução

A função `super()` é usada para chamar um método de uma classe pai. Isso é particularmente útil em herança quando você deseja estender a funcionalidade de um método do pai sem substituí-lo completamente.

### Exemplo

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

## Links relevantes

- [Cheat Sheet: Noções Básicas de OOP](/cheatsheet/oop-basics)
- [Cheat Sheet: Decorators](/cheatsheet/decorators)
- [Cheat Sheet: Funções](/cheatsheet/functions)
- [object()](/builtin/object)
- [isinstance()](/builtin/isinstance)
- [issubclass()](/builtin/issubclass)
- [classmethod()](/builtin/classmethod)
- [staticmethod()](/builtin/staticmethod)
- [property()](/builtin/property)

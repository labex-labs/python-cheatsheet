---
title: 'Função Embutida vars() do Python - Folha de Dicas Python'
description: 'Retorna o atributo __dict__ de um módulo, classe, instância ou qualquer outro objeto com um atributo __dict__.'
---

# Função built-in vars() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#vars)**
>
> Retorna o atributo __dict__ de um módulo, classe, instância ou qualquer outro objeto com um atributo __dict__.

## Introdução

A função `vars()` retorna o atributo `__dict__` de um objeto. Este dicionário contém os atributos graváveis do objeto. É uma maneira conveniente de ver todos os atributos de um objeto de uma só vez.

Se chamada sem argumentos, `vars()` age como `locals()`, retornando um dicionário da tabela de símbolos local.

### Exemplos

**Obtendo os atributos de um objeto:**

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

my_person = Person("Dwight", 35)
print(vars(my_person))
```

```output
{'name': 'Dwight', 'age': 35}
```

**Usando `vars()` sem argumentos:**

```python
def my_function():
    x = 10
    print(vars())

my_function()
```

```output
{'x': 10}
```

## Links relevantes

- [Cheat Sheet: Noções Básicas de OOP](/cheatsheet/oop-basics)
- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [Cheat Sheet: Dicionários](/cheatsheet/dictionaries)
- [dir()](/builtin/dir)
- [object()](/builtin/object)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

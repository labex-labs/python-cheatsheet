---
title: 'Função Embutida hasattr() do Python - Folha de Dicas Python'
description: 'Os argumentos são um objeto e uma string. O resultado é Verdadeiro se a string for o nome de um dos atributos do objeto, Falso caso contrário. (Isso é implementado chamando getattr(objeto, nome) e verificando se levanta um AttributeError ou não.)'
---

# Função built-in Python hasattr()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#hasattr)**
>
> Os argumentos são um objeto e uma string. O resultado é `True` se a string for o nome de um dos atributos do objeto, `False` caso contrário. (Isto é implementado chamando [getattr(object, name)](/builtin/getattr) e verificando se levanta um AttributeError ou não.)

## Introdução

A função `hasattr()` verifica se um objeto possui um determinado atributo. Ela recebe o objeto e o nome do atributo (como uma string) como argumentos e retorna `True` se o atributo existir, e `False` caso contrário.

### Exemplo

```python
class Person:
    name = "John"
    age = 30

p = Person()

print(hasattr(p, 'name'))
print(hasattr(p, 'age'))
print(hasattr(p, 'email'))
```

```output
True
True
False
```

## Links relevantes

- [`getattr()`](/builtin/getattr)
- [`setattr()`](/builtin/setattr)
- [`delattr()`](/builtin/delattr)
- [Noções Básicas de OOP](/cheatsheet/oop-basics)
- [`dir()`](/builtin/dir)

---
title: 'Função Embutida dict() em Python - Guia Rápido Python'
description: 'Cria um novo dicionário. O objeto dict é a classe de dicionário. Consulte dict e Tipos de Mapeamento — dict para documentação sobre esta classe.'
---

# Função built-in Python dict()

> **Da [documentação do Python 3](https://docs.python.org/3/library/stdtypes.html#dict)**
>
> Cria um novo dicionário. O objeto `dict` é a classe de dicionário.

O construtor `dict()` em Python é uma maneira versátil de criar dicionários.

Você pode criar um dicionário vazio, ou criar um dicionário a partir de argumentos de palavra-chave ou a partir de um [iterável](/builtin/iter) de pares chave-valor.

## Exemplos

**Criando um dicionário vazio:**

```python
my_dict = dict()
print(my_dict)
```

```output
{}
```

**Criando um dicionário com argumentos de palavra-chave:**

```python
# Usando argumentos de palavra-chave
my_dict = dict(name="John", age=30)
print(my_dict)
```

```output
{'name': 'John', 'age': 30}
```

**Criando um dicionário a partir de um iterável:**

```python
my_list = [('name', 'Jane'), ('age', 25)]
my_dict = dict(my_list)
print(my_dict)
```

```output
{'name': 'Jane', 'age': 25}
```

Criando um dicionário vazio:

```python
a = dict()
type(a)
```

```output
<class 'dict'>
```

## Links relevantes

- [`iter()`](/builtin/iter)
- [Dicionários](/cheatsheet/dictionaries)
- [Tipos de Dados](/cheatsheet/basics#tipos-de-dados)
- [`len()`](/builtin/len)
- [`list()`](/builtin/list)
- [`tuple()`](/builtin/tuple)

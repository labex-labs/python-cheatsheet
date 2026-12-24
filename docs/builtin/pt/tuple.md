---
title: 'Função Embutida tuple() em Python - Guia Rápido Python'
description: 'Em vez de ser uma função, tuple é na verdade um tipo de sequência imutável, conforme documentado em Tuplas e Tipos de Sequência — list, tuple, range.'
---

# Função built-in tuple() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#tuple)**
>
> Em vez de ser uma função, tuple é na verdade um tipo de sequência imutável, conforme documentado em Tuples and Sequence Types — list, tuple, range.

## Introdução

Embora `tuple` seja tecnicamente um tipo, ele pode ser usado como uma função para criar tuplas. Tuplas são sequências imutáveis, o que significa que não podem ser alteradas após serem criadas.

O construtor `tuple()` pode ser usado para criar uma tupla vazia ou para converter um iterável (como uma lista) em uma tupla.

### Exemplos

**Criar uma tupla vazia:**

```python
empty_tuple = tuple()
print(empty_tuple)
```

```output
()
```

**Criar uma tupla a partir de uma lista:**

```python
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
print(my_tuple)
```

```output
(1, 2, 3)
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: \*args e \*\*kwargs](/cheatsheet/args-and-kwargs)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [Blog: \*args e \*\*kwargs Explicados](/blog/python-easy-args-kwargs)
- [len()](/builtin/len)
- [sorted()](/builtin/sorted)
- [reversed()](/builtin/reversed)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [list()](/builtin/list)
- [set()](/builtin/set)
- [dict()](/builtin/dict)

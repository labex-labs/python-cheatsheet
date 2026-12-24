---
title: 'Função Embutida sum() do Python - Folha de Dicas Python'
description: 'Soma o valor inicial e os itens de um iterável da esquerda para a direita e retorna o total. Os itens do iterável são normalmente números, e o valor inicial não pode ser uma string.'
---

# Função built-in sum() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#func-sum)**
>
> Soma o valor inicial e os itens de um iterável da esquerda para a direita e retorna o total. Os itens do iterável são normalmente números, e o valor inicial não pode ser uma string.

## Introdução

A função `sum()` calcula a soma de todos os itens em um iterável (como uma lista ou tupla). Você também pode fornecer um valor `start` opcional, que é adicionado ao total.

### Exemplos

**Somando uma lista de números:**

```python
numbers = [1, 2, 3, 4, 5]
print(sum(numbers))
```

```output
15
```

**Somando com um valor inicial:**

```python
numbers = [1, 2, 3]
print(sum(numbers, 10))  # 10 + 1 + 2 + 3
```

```output
16
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Tipos de Dados do Python](/blog/python-data-types)
- [Módulo: itertools](/modules/itertools-module)
- [len()](/builtin/len)
- [min()](/builtin/min)
- [max()](/builtin/max)
- [int()](/builtin/int)
- [float()](/builtin/float)

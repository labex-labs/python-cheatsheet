---
title: 'Função Embutida sorted() do Python - Guia Rápido Python'
description: 'Retorna uma nova lista ordenada a partir dos itens no iterável.'
---

# Função embutida sorted() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#sorted)**
>
> Retorna uma nova lista ordenada a partir dos itens no iterável.

## Introdução

A função `sorted()` retorna uma nova lista ordenada a partir dos itens em um iterável. Ela não modifica o iterável original.

Você também pode usar o parâmetro `reverse` para ordenar em ordem decrescente.

### Exemplos

**Ordenando uma lista de números:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers = sorted(numbers)
print(sorted_numbers)
```

```output
[1, 1, 2, 3, 4, 5, 6, 9]
```

**Ordenando uma lista de strings:**

```python
words = ["banana", "apple", "cherry"]
sorted_words = sorted(words)
print(sorted_words)
```

```output
['apple', 'banana', 'cherry']
```

**Ordenando em ordem inversa:**

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
sorted_numbers_desc = sorted(numbers, reverse=True)
print(sorted_numbers_desc)
```

```output
[9, 6, 5, 4, 3, 2, 1, 1]
```

## Links relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Dicionários](/cheatsheet/dictionaries)
- [Cheat Sheet: Funções (para o argumento key)](/cheatsheet/functions)
- [list()](/builtin/list)
- [reversed()](/builtin/reversed)
- [min()](/builtin/min)
- [max()](/builtin/max)

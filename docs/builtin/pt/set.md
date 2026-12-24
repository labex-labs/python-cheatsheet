---
title: 'Função Embutida set() do Python - Folha de Dicas Python'
description: 'Retorna um novo objeto set, opcionalmente com elementos retirados de um iterável. set é uma classe embutida. Consulte set e Tipos de Conjunto — set, frozenset para documentação sobre esta classe.'
---

# Função built-in Python set()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#set)**
>
> Retorna um novo objeto set, opcionalmente com elementos retirados de um iterável. set é uma classe built-in. Veja [set](/cheatsheet/sets) e Set Types — set, frozenset para documentação sobre esta classe.

## Introdução

O construtor `set()` cria um novo conjunto (set). Um conjunto é uma coleção não ordenada de elementos únicos. Você pode criar um conjunto vazio ou criar um conjunto a partir de um iterável.

### Exemplos

**Criar um conjunto vazio:**

```python
my_set = set()
print(my_set)
```

```output
set()
```

**Criar um conjunto a partir de uma lista (duplicatas são removidas):**

```python
my_list = [1, 2, 2, 3, 3, 3]
my_set = set(my_list)
print(my_set)
```

```output
{1, 2, 3}
```

## Links Relevantes

- [Cheat Sheet: Sets](/cheatsheet/sets)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Blog: Python Sets - O Que, Por Que, Como](/blog/python-sets-what-why-how)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [len()](/builtin/len)
- [frozenset()](/builtin/frozenset)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)

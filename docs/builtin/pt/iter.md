---
title: 'Função Embutida iter() do Python - Folha de Dicas Python'
description: 'Retorna um objeto iterador. O primeiro argumento é interpretado de forma muito diferente dependendo da presença do segundo argumento. Sem um segundo argumento, o objeto deve ser um objeto de coleção que suporte o protocolo iterável, ou deve suportar o protocolo de sequência. Se não suportar nenhum desses protocolos, um TypeError é levantado.'
---

# Função built-in iter() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#iter)**
>
> Retorna um objeto iterador. O primeiro argumento é interpretado de forma muito diferente dependendo da presença do segundo argumento. Sem um segundo argumento, object deve ser um objeto de coleção que suporte o protocolo iterável, ou deve suportar o protocolo de sequência. Se não suportar nenhum desses protocolos, TypeError é levantado.

## Introdução

A função `iter()` retorna um objeto iterador. Um iterador é um objeto sobre o qual se pode iterar (fazer um loop). É o que alimenta os loops `for` em Python.

Você pode usar `iter()` para obter um iterador de qualquer objeto iterável, como uma lista, tupla ou string.

### Exemplos

**Obtendo um iterador de uma lista:**

```python
my_list = [1, 2, 3]
my_iter = iter(my_list)

print(next(my_iter))
print(next(my_iter))
print(next(my_iter))
```

```output
1
2
3
```

```python
i = iter([1, 2, 3])
print(i)
print(i.__next__())
print(i.__next__())
print(i.__next__())
```

```output
<list_iterator object at 0x7f93158badc0>
1
2
3
```

## Links relevantes

- [`next()`](/builtin/next)
- [Fluxo de Controle](/cheatsheet/control-flow)
- [Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [`enumerate()`](/builtin/enumerate)
- [`zip()`](/builtin/zip)
- [`map()`](/builtin/map)
- [`filter()`](/builtin/filter)

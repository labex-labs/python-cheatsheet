---
title: 'Função Embutida next() do Python - Folha de Dicas Python'
description: "Recupera o próximo item do iterador chamando seu método __next__(). Se 'default' for fornecido, ele é retornado se o iterador estiver esgotado, caso contrário, StopIteration é levantada."
---

# Função built-in next() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#next)**
>
> Recupera o próximo item do iterador chamando seu método __next__(). Se default for fornecido, ele será retornado se o iterador estiver esgotado, caso contrário, StopIteration será levantada.

## Introdução

A função `next()` recupera o próximo item de um iterador. Se o iterador estiver esgotado, ela levanta uma exceção `StopIteration`.

Você também pode fornecer um valor padrão a ser retornado se o iterador estiver esgotado, o que evita a exceção `StopIteration`.

### Exemplos

**Usando `next()` com um iterador:**

```python
my_list = [1, 2]
my_iter = iter(my_list)

print(next(my_iter))
print(next(my_iter))

try:
    print(next(my_iter))
except StopIteration:
    print("Iterator is exhausted")
```

```output
1
2
Iterator is exhausted
```

**Usando `next()` com um valor padrão:**

```python
my_iter = iter([1])
print(next(my_iter, "default"))
print(next(my_iter, "default"))
```

```output
1
default
```

Mais exemplos:

```python
i = iter([1, 2, 3])
print(next(i))
print(next(i))
print(next(i))
```

```output
1
2
3
```

## Links relevantes

- [Cheat Sheet: Controle de Fluxo (laços for)](/cheatsheet/control-flow)
- [Módulo: itertools](/modules/itertools-module)
- [iter()](/builtin/iter)
- [map()](/builtin/map)
- [filter()](/builtin/filter)
- [zip()](/builtin/zip)

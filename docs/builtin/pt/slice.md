---
title: 'Função Embutida slice() do Python - Folha de Dicas Python'
description: 'Retorna um objeto slice representando o conjunto de índices especificado por range(start, stop, step). Os argumentos start e step são definidos como None por padrão. Objetos Slice possuem atributos de dados somente leitura start, stop e step que meramente retornam os valores dos argumentos (ou seus padrões).'
---

# Função built-in slice() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#slice)**
>
> Retorna um objeto slice que representa o conjunto de índices especificado por range(start, stop, step). Os argumentos start e step são definidos como None por padrão. Objetos Slice têm atributos de dados somente leitura start, stop e step que meramente retornam os valores dos argumentos (ou seus padrões).

## Introdução

A função `slice()` em Python retorna um objeto slice que pode ser usado para fatiar sequências como listas, tuplas ou strings. Um objeto slice representa um conjunto de índices especificado por `start`, `stop` e `step`.

## Exemplos

```python
furniture = ['table', 'chair', 'rack', 'shelf']

print(furniture[0:4])
print(furniture[1:3])
print(furniture[0:-1])
print(furniture[:2])
print(furniture[1:])
print(furniture[:])
```

```output
['table', 'chair', 'rack', 'shelf']
['chair', 'rack']
['table', 'chair', 'rack']
['table', 'chair']
['chair', 'rack', 'shelf']
['table', 'chair', 'rack', 'shelf']
```

Fatiar a lista completa executará uma cópia:

```python
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]
print(spam2)

spam.append('dog')
print(spam)
print(spam2)
```

```output
['cat', 'bat', 'rat', 'elephant']
['cat', 'bat', 'rat', 'elephant', 'dog']
['cat', 'bat', 'rat', 'elephant']
```

## Links Relevantes

- [Cheat Sheet: Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Cheat Sheet: Manipulação de Strings](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Comprehensions](/cheatsheet/comprehensions)
- [Módulo: itertools (islice)](/modules/itertools-module)
- [range()](/builtin/range)
- [len()](/builtin/len)
- [reversed()](/builtin/reversed)
- [sorted()](/builtin/sorted)
- [enumerate()](/builtin/enumerate)
- [zip()](/builtin/zip)
- [map()](/builtin/map)
- [filter()](/builtin/filter)

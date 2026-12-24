---
title: 'Função Integrada ord() do Python - Folha de Dicas Python'
description: 'Dada uma string que representa um caractere Unicode, retorna um inteiro que representa o ponto de código Unicode desse caractere.'
---

# Função built-in ord() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#ord)**
>
> Dada uma string que representa um único caractere Unicode, retorna um inteiro que representa o ponto de código Unicode desse caractere.

## Introdução

A função `ord()` é o inverso de [chr()](/builtin/chr). Ela recebe uma string de caractere único e retorna seu ponto de código Unicode, que é um inteiro.

### Exemplos

```python
# Obter o ponto de código Unicode de um caractere
print(ord('A'))
print(ord('€'))
print(ord('1'))
print(ord('a'))
```

```output
65
8364
49
97
```

## Links relevantes

- [Cheat Sheet: Manipulando Strings](/cheatsheet/manipulating-strings)
- [Blog: Tipos de Dados do Python](/blog/python-data-types)
- [chr()](/builtin/chr)
- [ascii()](/builtin/ascii)

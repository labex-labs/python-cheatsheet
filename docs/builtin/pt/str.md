---
title: 'Função Embutida str() do Python - Folha de Dicas Python'
description: 'Retorna uma versão em string do objeto. Se o objeto não for fornecido, retorna uma string vazia. Caso contrário, o comportamento de str() depende se a codificação ou erros são fornecidos.'
---

# Função built-in Python str()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#func-str)**
>
> Retorna uma versão em string do objeto. Se nenhum objeto for fornecido, retorna a string vazia. Caso contrário, o comportamento de str() depende se codificação ou erros são fornecidos.

## Introdução

A função `str()` em Python é uma função built-in que retorna uma versão em string de um objeto. Se nenhum objeto for fornecido, ela retorna uma string vazia. É uma função versátil para converter outros tipos de dados em strings.

## Exemplos

```python
# transformar um inteiro em uma string
from_integer = str(29)
print(from_integer)
print(type(from_integer))
```

```output
29
<class 'str'>
```

```python
# transformar um float em string
from_float = str(-3.14)
print(from_float)
print(type(from_float))
```

```output
-3.14
<class 'str'>
```

```python
# retornar uma string vazia
str()
```

```output
''
```

## Links relevantes

- [Cheat Sheet: Manipulação de Strings](/cheatsheet/manipulating-strings)
- [Cheat Sheet: Formatação de Strings](/cheatsheet/string-formatting)
- [Blog: Tipos de Dados Python](/blog/python-data-types)
- [repr()](/builtin/repr)
- [ascii()](/builtin/ascii)
- [bytes()](/builtin/bytes)
- [format()](/builtin/format)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)
- [set()](/builtin/set)

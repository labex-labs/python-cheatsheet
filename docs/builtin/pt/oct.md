---
title: 'Função Integrada oct() do Python - Guia Rápido Python'
description: 'Converte um número inteiro para uma string octal prefixada com “0o”. O resultado é uma expressão Python válida. Se x não for um objeto int do Python, ele deve definir um método __index__() que retorna um inteiro.'
---

# Função built-in oct() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#oct)**
>
> Converte um número inteiro para uma string octal prefixada com “0o”. O resultado é uma expressão Python válida. Se x não for um objeto [int](/builtin/int) do Python, ele deve definir um método __index__() que retorna um inteiro.

## Introdução

A função `oct()` converte um número inteiro para sua representação octal. A string resultante é prefixada com "0o" para indicar que é um número octal.

### Exemplos

Aqui estão alguns exemplos de como usar `oct()`:

```python
# Converter inteiros para octal
print(oct(8))
print(oct(10))
print(oct(100))
print(oct(1))
print(oct(1000))
```

```output
0o10
0o12
0o144
0o1
0o1750
```

## Links relevantes

- [Blog: Tipos de Dados do Python](/blog/python-data-types)
- [Cheat Sheet: Formatação de Strings](/cheatsheet/string-formatting)
- [bin()](/builtin/bin)
- [hex()](/builtin/hex)
- [int()](/builtin/int)
- [format()](/builtin/format)

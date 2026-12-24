---
title: 'Função Embutida divmod() do Python - Folha de Dicas Python'
description: 'Recebe dois números (não complexos) como argumentos e retorna um par de números consistindo em seu quociente e resto ao usar a divisão inteira. Com tipos de operandos mistos, aplicam-se as regras para operadores aritméticos binários.'
---

# Função built-in divmod() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#divmod)**
>
> Recebe dois números (não complexos) como argumentos e retorna um par de números consistindo em seu quociente e resto ao usar a divisão inteira. Com tipos de operandos mistos, aplicam-se as regras para operadores aritméticos binários.

## Introdução

A função `divmod()` recebe dois números como argumentos e retorna uma tupla contendo o quociente e o resto de sua divisão inteira. É uma maneira conveniente de obter ambos os resultados em uma única chamada.

### Exemplos

```python
# Obter quociente e resto
quotient, remainder = divmod(10, 3)
print(quotient)
print(remainder)
print(divmod(2, 2))
print(divmod(10, 2))
print(divmod(7, 2))
```

```output
3
1
(1, 0)
(5, 0)
(3, 1)
```

## Links relevantes

- [Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Tipos de Dados](/cheatsheet/basics#tipos-de-dados)
- [`int()`](/builtin/int)
- [`float()`](/builtin/float)
- [`tuple()`](/builtin/tuple)

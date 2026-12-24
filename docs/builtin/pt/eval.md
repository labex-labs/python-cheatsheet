---
title: 'Função Embutida eval() do Python - Folha de Dicas Python'
description: 'Os argumentos são uma string e dicionários opcionais globals e locals. Se fornecido, globals deve ser um dicionário. Se fornecido, locals pode ser qualquer objeto de mapeamento.'
---

# Função built-in Python eval()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#eval)**
>
> Os argumentos são uma string e opcionais globals e locals. Se fornecidos, globals deve ser um dicionário. Se fornecidos, locals pode ser qualquer objeto de mapeamento.

## Introdução

A função `eval()` em Python é uma função built-in que analisa uma string como uma expressão Python e a avalia. Ela pode ser usada para executar código Python arbitrário a partir de uma string, o que pode ser poderoso e arriscado. É frequentemente usada em situações onde você precisa avaliar expressões geradas dinamicamente, mas deve ser usada com cautela devido a potenciais vulnerabilidades de segurança.

## Exemplos

```python
eval('1 + 4')
```

```output
5
```

```python
eval('print("Hello World!")')
```

```output
Hello World!
```

```python
x = 10
eval('x == 10')
```

```output
True
```

A função `eval()` também pode ser usada com a função [print()](/builtin/print) para exibir a saída no console.

## Links relevantes

- [`compile()`](/builtin/compile)
- [`exec()`](/builtin/exec)
- [`globals()`](/builtin/globals)
- [`locals()`](/builtin/locals)
- [Debugging](/cheatsheet/debugging)

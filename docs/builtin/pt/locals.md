---
title: 'Função Embutida locals() do Python - Guia Rápido do Python'
description: 'Atualiza e retorna um dicionário que representa a tabela de símbolos local atual. Variáveis livres são retornadas por locals() quando chamada em blocos de função, mas não em blocos de classe. Note que no nível do módulo, locals() e globals() são o mesmo dicionário.'
---

# Função built-in locals() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#locals)**
>
> Atualiza e retorna um dicionário representando a tabela de símbolos local atual. Variáveis livres são retornadas por locals() quando é chamada em blocos de função, mas não em blocos de classe. Note que no nível do módulo, locals() e [globals()](/builtin/globals) são o mesmo dicionário.

## Introdução

A função `locals()` retorna um dicionário que representa a tabela de símbolos local atual. Isso inclui todas as variáveis locais, argumentos e outros objetos no escopo atual.

É uma ferramenta útil para inspecionar o namespace local.

### Exemplo

```python
def my_function(arg1, arg2):
    local_var = "Eu sou local"
    print(locals())

my_function("hello", "world")
```

```output
{'arg1': 'hello', 'arg2': 'world', 'local_var': 'Eu sou local'}
```

## Links relevantes

- [Cheat Sheet: Debugging](/cheatsheet/debugging)
- [Cheat Sheet: Funções](/cheatsheet/functions)
- [Cheat Sheet: Dicionários](/cheatsheet/dictionaries)
- [globals()](/builtin/globals)
- [dir()](/builtin/dir)

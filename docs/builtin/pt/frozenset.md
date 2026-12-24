---
title: 'Função Embutida Python frozenset() - Guia Rápido Python'
description: 'Retorna um novo objeto frozenset, opcionalmente com elementos retirados de um iterável. frozenset é uma classe embutida. Consulte frozenset e Tipos de Conjunto — set, frozenset para documentação sobre esta classe.'
---

# Função built-in Python frozenset()

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#frozenset)**
>
> Retorna um novo objeto frozenset, opcionalmente com elementos retirados do iterável. [frozenset](/builtin/frozenset) é uma classe built-in. Veja [frozenset](/builtin/frozenset) e Tipos de Conjunto — [set](/builtin/set), [frozenset](/builtin/frozenset) para documentação sobre esta classe.

## Introdução

A função `frozenset()` em Python é uma função built-in que cria um conjunto imutável e _hashable_ a partir de um iterável. Ao contrário de um `set` regular, um `frozenset` não pode ser modificado após sua criação, o que significa que você não pode adicionar ou remover elementos. Essa imutabilidade o torna adequado para uso como chave de dicionário ou como elemento em outro conjunto.

## Exemplos

```python
frozenset([1, 2, 3])
frozenset({1, 2, 3})
frozenset((1, 2, 3))
```

```output
frozenset({1, 2, 3})
frozenset({1, 2, 3})
frozenset({1, 2, 3})
```

## Links relevantes

- [`set()`](/builtin/set)
- [Sets](/cheatsheet/sets)
- [Python Sets: O Quê, Porquê e Como](/blog/python-sets-what-why-how)
- [`tuple()`](/builtin/tuple)
- [`hash()`](/builtin/hash)

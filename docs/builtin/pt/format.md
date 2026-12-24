---
title: 'Função Embutida format() do Python - Folha de Dicas Python'
description: 'Converte um valor para uma representação “formatada”, conforme controlado por format_spec. A interpretação de format_spec dependerá do tipo do argumento value. [...]'
---

# Função built-in format() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#format)**
>
> Converte um valor para uma representação "formatada", conforme controlado por format_spec. A interpretação de format_spec dependerá do tipo do argumento value. [...].

## Introdução

A função `format()` em Python é uma função built-in versátil que permite criar strings formatadas. Ela fornece uma maneira de incorporar valores em uma string, controlar seu alinhamento e especificar sua apresentação, como o número de casas decimais ou o preenchimento.

A função [format()](/builtin/format) formata um valor especificado em um formato especificado.

## Exemplos

```python
name = 'Micheal'
company = 'Dunder Mifflin'

print("My name is {0} and I work for {1}.".format(name, company))

# Formatting string (faster and easier)
print(f"My name is {name} and I work for {company}.")
```

```output
My name is Micheal and I work for Dunder Mifflin.
My name is Micheal and I work for Dunder Mifflin.
```

## Links relevantes

- [str()](/builtin/str/)
- [Formatação de Strings](/cheatsheet/string-formatting)
- [Manipulação de Strings](/cheatsheet/manipulating-strings)
- [print()](/builtin/print)

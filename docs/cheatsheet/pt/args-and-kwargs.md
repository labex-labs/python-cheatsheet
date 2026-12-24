---
title: 'Python Args e Kwargs - Folha de Dicas Python'
description: 'Args e kwargs podem parecer assustadores, mas a verdade é que não são difíceis de entender e têm o poder de conceder flexibilidade e legibilidade às suas funções.'
labUrl: 'https://labex.io/pt/labs/python-python-args-and-kwargs-633646?course=python-cheatsheet'
---

# Args e Kwargs do Python

> **[Python args and kwargs Made Easy](https://docs.python.org/3/tutorial/index.html)**
>
> `*args` e `**kwargs` podem parecer assustadores, mas a verdade é que não são tão difíceis de entender e têm o poder de conceder muita flexibilidade às suas funções.

## Args e Kwargs

`*args` e `**kwargs` permitem que você passe um número indefinido de argumentos e palavras-chave ao chamar uma função.

```python
# Define uma função que aceita qualquer número de argumentos posicionais e de palavra-chave
def some_function(*args, **kwargs):
    pass

# Chama com qualquer número de argumentos posicionais
some_function(arg1, arg2, arg3)

# Chama com qualquer número de argumentos de palavra-chave
some_function(key1=arg1, key2=arg2, key3=arg3)

# Chama com argumentos posicionais e de palavra-chave
some_function(arg, key1=arg1)

# Ou chama sem argumentos
some_function()
```

> **Convenções do Python**
>
> As palavras `*args` e `**kwargs` são convenções. Elas não são impostas pelo interpretador, mas são consideradas boas práticas pela comunidade Python.

## Args

Você pode acessar os _argumentos_ através da variável `args`:

```python
# *args coleta argumentos posicionais em uma tupla
def some_function(*args):
    print(f'Argumentos passados: {args} como {type(args)}')

# Passa múltiplos argumentos - eles serão coletados na tupla args
some_function('arg1', 'arg2', 'arg3')
```

```output
Arguments passed: ('arg1', 'arg2', 'arg3') as <class 'tuple'>
```

:::quiz cheatsheet-args-and-kwargs-1
Em que tipo de dado o `*args` coleta os argumentos?

- [ ] Uma lista
- [x] Uma tupla
- [ ] Um dicionário
- [ ] Um conjunto (set)

O parâmetro `*args` coleta argumentos posicionais em uma tupla. Isso permite que uma função aceite qualquer número de argumentos posicionais.
:::

## Kwargs

Palavras-chave são acessadas através da variável `kwargs`:

```python
# **kwargs coleta argumentos de palavra-chave em um dicionário
def some_function(**kwargs):
    print(f'Palavras-chave: {kwargs} como {type(kwargs)}')

# Passa argumentos de palavra-chave - eles serão coletados no dicionário kwargs
some_function(key1='arg1', key2='arg2')
```

```output
keywords: {'key1': 'arg1', 'key2': 'arg2'} as <class 'dict'>
```

:::quiz cheatsheet-args-and-kwargs-2
Em que tipo de dado o `**kwargs` coleta os argumentos?

- [ ] Uma lista
- [ ] Uma tupla
- [x] Um dicionário
- [ ] Um conjunto (set)

O parâmetro `**kwargs` coleta argumentos de palavra-chave em um dicionário. Isso permite que uma função aceite qualquer número de argumentos de palavra-chave.
:::

## Desempacotar argumentos na chamada

`*` expande um iterável em argumentos posicionais e `**` passa um mapeamento como argumentos nomeados. Atribuir duas vezes o mesmo parâmetro gera um `TypeError`.

```python
def label(name, count, *, unit):
    return f"{name}: {count} {unit}"

values = ("Tea", 2)
options = {"unit": "cups"}
print(label(*values, **options))
```

```output
Tea: 2 cups
```

## Links relevantes

- [Funções](/cheatsheet/functions)
- [Listas e Tuplas](/cheatsheet/lists-and-tuples)
- [Dicionários Python](/cheatsheet/dictionaries)
- [tuple()](/builtin/tuple)
- [dict()](/builtin/dict)

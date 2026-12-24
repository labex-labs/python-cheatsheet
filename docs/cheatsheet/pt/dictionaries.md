---
title: 'Dicionários Python - Guia Rápido Python'
description: 'Em Python, um dicionário é uma coleção ordenada por inserção (a partir do Python 3.7) de pares chave-valor.'
labUrl: 'https://labex.io/pt/labs/python-python-dictionaries-633655?course=python-cheatsheet'
---

# Dicionários Python

Em Python, um dicionário é uma coleção _ordenada_ (a partir do Python 3.7) de pares de `chave`: `valor`.

> **Da [documentação](https://docs.python.org/3/tutorial/datastructures.html#dictionaries) do Python 3**
>
> As principais operações em um dicionário são armazenar um valor com alguma chave e extrair o valor dada a chave. Também é possível excluir um par chave:valor com `del`.

Exemplo de Dicionário:

```python
# Dicionário: coleção de pares chave-valor
meu_gato = {
    'tamanho': 'gordo',          # chave: 'tamanho', valor: 'gordo'
    'cor': 'cinza',         # chave: 'cor', valor: 'cinza'
    'disposicao': 'barulhento'    # chave: 'disposicao', valor: 'barulhento'
}
```

## Definir chave, valor usando o operador de subscrito `[]`

```python
# Adicionar ou atualizar entrada do dicionário usando o operador de subscrito
meu_gato = {
 'tamanho': 'gordo',
 'cor': 'cinza',
 'disposicao': 'barulhento',
}
meu_gato['idade_anos'] = 2  # Adicionar novo par chave-valor
print(meu_gato)
```

```output
{'tamanho': 'gordo', 'cor': 'cinza', 'disposicao': 'barulhento', 'idade_anos': 2}
```

## Obter valor usando o operador de subscrito `[]`

Caso a chave não esteja presente no dicionário, é levantada uma [`KeyError`](https://docs.python.org/3/library/exceptions.html#KeyError).

```python
meu_gato = {
 'tamanho': 'gordo',
 'cor': 'cinza',
 'disposicao': 'barulhento',
}
print(meu_gato['tamanho'])
```

```output
gordo
```

```python
print(meu_gato['cor_olho'])
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 'cor_olho'
```

## values()

O método `values()` obtém os **valores** do dicionário:

```python
# Iterar sobre os valores do dicionário usando o método .values()
animal_estimacao = {'cor': 'vermelho', 'idade': 42}
for valor in animal_estimacao.values():  # Percorrer todos os valores
    print(valor)
```

```output
vermelho
42
```

## keys()

O método `keys()` obtém as **chaves** do dicionário:

```python
# Iterar sobre as chaves do dicionário usando o método .keys()
animal_estimacao = {'cor': 'vermelho', 'idade': 42}
for chave in animal_estimacao.keys():  # Percorrer todas as chaves
    print(chave)
```

```output
cor
idade
```

Não há necessidade de usar **.keys()** pois, por padrão, você percorrerá as chaves:

```python
# Iterar diretamente sobre o dicionário percorre as chaves (comportamento padrão)
animal_estimacao = {'cor': 'vermelho', 'idade': 42}
for chave in animal_estimacao:  # Equivalente a for chave in animal_estimacao.keys()
    print(chave)
```

```output
cor
idade
```

## items()

O método `items()` obtém os **itens** de um dicionário e os retorna como uma [Tupla](/cheatsheet/lists-and-tuples#o-tipo-de-dado-tuple):

```python
animal_estimacao = {'cor': 'vermelho', 'idade': 42}
for item in animal_estimacao.items():
    print(item)
```

```output
('cor', 'vermelho')
('idade', 42)
```

Usando os métodos `keys()`, `values()` e `items()`, um loop `for` pode iterar sobre as chaves, valores ou pares chave-valor em um dicionário, respectivamente.

```python
# Iterar sobre pares chave-valor usando o método .items()
animal_estimacao = {'cor': 'vermelho', 'idade': 42}
for chave, valor in animal_estimacao.items():  # Desempacotar tupla em chave e valor
    print(f'Chave: {chave} Valor: {valor}')
```

```output
Chave: cor Valor: vermelho
Chave: idade Valor: 42
```

## get()

O método `get()` retorna o valor de um item com a chave fornecida. Se a chave não existir, ele retorna `None`:

```python
# Método .get(): recupera o valor com segurança, retorna None se a chave não existir
esposa = {'nome': 'Rose', 'idade': 33}

f'O nome da minha esposa é {esposa.get("nome")}'  # Retorna 'Rose'
```

```output
'O nome da minha esposa é Rose'
```

```python
f'Ela tem {esposa.get("idade")} anos.'
```

```output
'Ela tem 33 anos.'
```

```python
f'Ela é profundamente apaixonada por {esposa.get("marido")}'
```

```output
'Ela é profundamente apaixonada por None'
```

Você também pode alterar o valor padrão `None` para um de sua escolha:

```python
esposa = {'nome': 'Rose', 'idade': 33}

f'Ela é profundamente apaixonada por {esposa.get("marido", "amante")}'
```

```output
'Ela é profundamente apaixonada por amante'
```

## Adicionar itens com setdefault()

É possível adicionar um item a um dicionário desta forma:

```python
esposa = {'nome': 'Rose', 'idade': 33}
if 'tem_cabelo' not in esposa:
    esposa['tem_cabelo'] = True
```

Usando o método `setdefault`, podemos tornar o mesmo código mais curto:

```python
esposa = {'nome': 'Rose', 'idade': 33}
esposa.setdefault('tem_cabelo', True)
esposa
```

```output
{'nome': 'Rose', 'idade': 33, 'tem_cabelo': True}
```

## Remover Itens

### pop()

O método `pop()` remove e retorna um item com base em uma chave fornecida.

```python
esposa = {'nome': 'Rose', 'idade': 33, 'cabelo': 'castanho'}
esposa.pop('idade')
```

```output
33
```

```python
esposa
```

```output
{'nome': 'Rose', 'cabelo': 'castanho'}
```

:::quiz cheatsheet-dictionaries-1
O que `pop()` faz quando chamado em um dicionário?

- [ ] Apenas remove o par chave-valor
- [x] Remove e retorna o valor para a chave especificada
- [ ] Apenas retorna o valor sem removê-lo
- [ ] Remove todos os itens do dicionário

O método `pop()` remove o par chave-valor para a chave especificada e retorna o valor. Se a chave não existir, ele levanta um `KeyError` (a menos que você forneça um valor padrão).
:::

### popitem()

O método `popitem()` remove o último item em um dicionário e o retorna.

```python
esposa = {'nome': 'Rose', 'idade': 33, 'cabelo': 'castanho'}
esposa.popitem()
```

```output
('cabelo', 'castanho')
```

```python
esposa
```

```output
{'nome': 'Rose', 'idade': 33}
```

### del

O método `del` remove um item com base em uma chave fornecida.

```python
esposa = {'nome': 'Rose', 'idade': 33, 'cabelo': 'castanho'}
del esposa['idade']
esposa
```

```output
{'nome': 'Rose', 'cabelo': 'castanho'}
```

### clear()

O método `clear()` remove todos os itens em um dicionário.

```python
esposa = {'nome': 'Rose', 'idade': 33, 'cabelo': 'castanho'}
esposa.clear()
esposa
```

```output
{}
```

## Verificando chaves em um Dicionário

```python
pessoa = {'nome': 'Rose', 'idade': 33}

'nome' in pessoa.keys()
```

```output
True
```

```python
'altura' in pessoa.keys()
```

```output
False
```

```python
'pele' in pessoa # Você pode omitir keys()
```

```output
False
```

## Verificando valores em um Dicionário

```python
pessoa = {'nome': 'Rose', 'idade': 33}

'Rose' in pessoa.values()
```

```output
True
```

```python
33 in pessoa.values()
```

```output
True
```

## Impressão Formatada (Pretty Printing)

```python
import pprint

esposa = {'nome': 'Rose', 'idade': 33, 'tem_cabelo': True, 'cor_cabelo': 'castanho', 'altura': 1.6, 'cor_olho': 'castanho'}
pprint.pprint(esposa)
```

```output
{'altura': 1.6,
 'cor_cabelo': 'castanho',
 'cor_olho': 'castanho',
 'idade': 33,
 'nome': 'Rose',
 'tem_cabelo': True}
```

## Mesclar dois dicionários

Para Python 3.5+:

Observação: a sintaxe de desempacotamento funciona no Python 3.5+, enquanto a ordem exibida do dicionário é garantida no Python 3.7+.

```python
dict_a = {'a': 1, 'b': 2}
dict_b = {'b': 3, 'c': 4}
dict_c = {**dict_b, **dict_a}
dict_c
```

```output
{'b': 2, 'c': 4, 'a': 1}
```

:::quiz cheatsheet-dictionaries-2
Ao mesclar dois dicionários usando `{**dict_b, **dict_a}`, o que acontece se ambos os dicionários tiverem a mesma chave?

- [ ] O valor de `dict_b` sobrescreve o valor de `dict_a`
- [x] O valor de `dict_a` sobrescreve o valor de `dict_b`
- [ ] Ambos os valores são mantidos em uma lista
- [ ] Um erro é levantado

Ao mesclar dicionários com o operador de desempacotamento `**`, se ambos os dicionários tiverem a mesma chave, o valor do dicionário que vem por último (neste caso `dict_a`) sobrescreve o valor do dicionário anterior.
:::

## Links relevantes

- [Post de Blog Tipos de Dados Python](/blog/python-data-types)
- [Python \*args e \*\*kwargs Facilitados](/blog/python-easy-args-kwargs)
- [Comprehensions](/cheatsheet/comprehensions)
- [Args e Kwargs](/cheatsheet/args-and-kwargs)
- [Comprehensions Python Passo a Passo](/blog/python-comprehensions-step-by-step)
- [dict()](/builtin/dict)
- [len()](/builtin/len)
- [iter()](/builtin/iter)
- [zip()](/builtin/zip)

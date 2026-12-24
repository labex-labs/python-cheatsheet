---
title: 'Listas e Tuplas Python - Folha de Dicas Python'
description: "Use uma lista para adicionar, remover ou substituir itens e uma tupla para uma sequência fixa. Ambas permitem indexação, fatiamento e desempacotamento."
labUrl: 'https://labex.io/pt/labs/python-python-lists-and-tuples-633660?course=python-cheatsheet'
---

# Listas e Tuplas Python

Use uma lista para adicionar, remover ou substituir itens e uma tupla para uma sequência fixa. Ambas permitem indexação, fatiamento e desempacotamento.

| Tarefa | Expressão | Resultado |
| --- | --- | --- |
| Último item | `[1, 2, 3][-1]` | `3` |
| Dois primeiros | `[1, 2, 3][:2]` | `[1, 2]` |
| Inverter uma tupla | `(1, 2)[::-1]` | `(2, 1)` |
| Tupla com um item | `(1,)` | `(1,)` |

```python
# List: coleção ordenada de itens entre colchetes
['John', 'Peter', 'Debora', 'Charles']
```

## Obtendo valores com índices

```python
# Acessar elementos da lista usando índice (base 0, o primeiro elemento é o índice 0)
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0]  # Retorna o primeiro elemento: 'table'
```

```output
'table'
```

```python
furniture[1]
```

```output
'chair'
```

```python
furniture[2]
```

```output
'rack'
```

```python
furniture[3]
```

```output
'shelf'
```

## Índices negativos

```python
# Índice negativo: acessa elementos do final da lista
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[-1]  # Retorna o último elemento: 'shelf'
```

```output
'shelf'
```

```python
furniture[-3]
```

```output
'chair'
```

```python
f'The {furniture[-1]} is bigger than the {furniture[-3]}'
```

```output
'The shelf is bigger than the chair'
```

:::quiz cheatsheet-lists-and-tuples-1
O que `furniture[-1]` retorna se `furniture = ['table', 'chair', 'rack', 'shelf']`?

- [ ] `'table'`
- [x] `'shelf'`
- [ ] `['shelf']`
- [ ] `IndexError`

Índices negativos acessam elementos do final da lista. `-1` refere-se ao último elemento, `-2` ao penúltimo, e assim por diante.
:::

## Obtendo sublistas com Slices (Fatiamento)

```python
# Slicing: obter sublista usando a sintaxe [start:end] (end é exclusivo)
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0:4]  # Retorna elementos do índice 0 ao 3 (4 excluído)
```

```output
['table', 'chair', 'rack', 'shelf']
```

```python
furniture[1:3]
```

```output
['chair', 'rack']
```

```python
furniture[0:-1]
```

```output
['table', 'chair', 'rack']
```

```python
# Slice do início: omita o índice de início (padrão é 0)
furniture[:2]  # Retorna os dois primeiros elementos
```

```output
['table', 'chair']
```

```python
# Slice até o final: omita o índice final (padrão é o final da lista)
furniture[1:]  # Retorna todos os elementos do índice 1 até o final
```

```output
['chair', 'rack', 'shelf']
```

```python
furniture[:]
```

```output
['table', 'chair', 'rack', 'shelf']
```

O fatiamento da lista completa fará uma cópia:

```python
# O fatiamento cria uma cópia: [:] cria uma cópia superficial da lista
spam = ['cat', 'bat', 'rat', 'elephant']
spam2 = spam[:]  # Cria uma cópia, não uma referência
spam2
```

```output
['cat', 'bat', 'rat', 'elephant']
```

```python
spam.append('dog')
spam
```

```output
['cat', 'bat', 'rat', 'elephant', 'dog']
```

```python
spam2
```

```output
['cat', 'bat', 'rat', 'elephant']
```

:::quiz cheatsheet-lists-and-tuples-2
O que `spam[:]` cria quando `spam` é uma lista?

- [ ] Uma referência para a mesma lista
- [ ] Uma lista vazia
- [x] Uma cópia superficial da lista
- [ ] Uma lista invertida

O fatiamento da lista completa com `[:]` cria uma cópia superficial. Modificar a cópia não afetará a lista original.
:::

## Obtendo o comprimento de uma lista com len()

```python
# len() retorna o número de itens em uma lista
furniture = ['table', 'chair', 'rack', 'shelf']
len(furniture)  # Retorna 4
```

```output
4
```

## Alterando valores com índices

```python
# Modificar elementos da lista atribuindo novos valores aos índices
furniture = ['table', 'chair', 'rack', 'shelf']

furniture[0] = 'desk'  # Substitui o primeiro elemento
furniture
```

```output
['desk', 'chair', 'rack', 'shelf']
```

```python
furniture[2] = furniture[1]
furniture
```

```output
['desk', 'chair', 'chair', 'shelf']
```

```python
furniture[-1] = 'bed'
furniture
```

```output
['desk', 'chair', 'chair', 'bed']
```

## Concatenação e Replicação

```python
# Concatenação de listas: combina duas listas usando o operador +
[1, 2, 3] + ['A', 'B', 'C']  # Retorna [1, 2, 3, 'A', 'B', 'C']
```

```output
[1, 2, 3, 'A', 'B', 'C']
```

```python
# Replicação de lista: repete a lista várias vezes usando o operador *
['X', 'Y', 'Z'] * 3  # Retorna ['X', 'Y', 'Z', 'X', 'Y', 'Z', 'X', 'Y', 'Z']
```

```output
['X', 'Y', 'Z', 'X', 'Y', 'Z', 'X', 'Y', 'Z']
```

```python
my_list = [1, 2, 3]
my_list = my_list + ['A', 'B', 'C']
my_list
```

```output
[1, 2, 3, 'A', 'B', 'C']
```

## Usando loops for com Listas

```python
# Iterar sobre os elementos da lista usando loop for
furniture = ['table', 'chair', 'rack', 'shelf']

for item in furniture:  # Percorre cada item
    print(item)
```

```output
table
chair
rack
shelf
```

## Obtendo o índice em um loop com enumerate()

```python
# enumerate() retorna tanto o índice quanto o valor em um loop
furniture = ['table', 'chair', 'rack', 'shelf']

for index, item in enumerate(furniture):  # Obtém índice e item juntos
    print(f'index: {index} - item: {item}')
```

```output
index: 0 - item: table
index: 1 - item: chair
index: 2 - item: rack
index: 3 - item: shelf
```

## Loop em Múltiplas Listas com zip()

```python
# zip() combina múltiplas listas elemento por elemento em um loop
furniture = ['table', 'chair', 'rack', 'shelf']
price = [100, 50, 80, 40]

for item, amount in zip(furniture, price):  # Emparelha elementos de ambas as listas
    print(f'The {item} costs ${amount}')
```

```output
The table costs $100
The chair costs $50
The rack costs $80
The shelf costs $40
```

## Os operadores in e not in

```python
# Operador in: verifica se um item existe em uma lista
'rack' in ['table', 'chair', 'rack', 'shelf']  # Retorna True
```

```output
True
```

```python
'bed' in ['table', 'chair', 'rack', 'shelf']
```

```output
False
```

```python
furniture = ['table', 'chair', 'rack', 'shelf']
'bed' not in furniture
```

```output
True
```

```python
'rack' not in furniture
```

```output
False
```

## O Truque da Atribuição Múltipla

O truque da atribuição múltipla é um atalho que permite atribuir múltiplas variáveis com os valores em uma lista em uma única linha de código. Então, em vez de fazer isto:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
table = furniture[0]
chair = furniture[1]
rack = furniture[2]
shelf = furniture[3]
```

Você poderia digitar esta linha de código:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
table, chair, rack, shelf = furniture

table
```

```output
'table'
```

```python
chair
```

```output
'chair'
```

```python
rack
```

```output
'rack'
```

```python
shelf
```

```output
'shelf'
```

O truque da atribuição múltipla também pode ser usado para trocar os valores em duas variáveis:

```python
a, b = 'table', 'chair'
a, b = b, a
print(a)
```

```output
chair
```

```python
print(b)
```

```output
table
```

## O Método index

O método `index` permite encontrar o índice de um valor passando seu nome:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.index('chair')
```

```output
1
```

## Adicionando Valores

### append()

`append` adiciona um elemento ao final de uma `list`:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.append('bed')
furniture
```

```output
['table', 'chair', 'rack', 'shelf', 'bed']
```

:::quiz cheatsheet-lists-and-tuples-3
O que o método `append()` faz com uma lista?

- [x] Adiciona um elemento ao final da lista
- [ ] Adiciona um elemento ao início da lista
- [ ] Substitui o último elemento
- [ ] Remove o último elemento

O método `append()` adiciona um único elemento ao final de uma lista. Para adicionar um elemento em uma posição específica, use `insert()`.
:::

### insert()

`insert` adiciona um elemento a uma `list` em uma posição dada:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.insert(1, 'bed')
furniture
```

```output
['table', 'bed', 'chair', 'rack', 'shelf']
```

## Removendo Valores

### del

`del` remove um item usando o índice:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
del furniture[2]
furniture
```

```output
['table', 'chair', 'shelf']
```

```python
del furniture[2]
furniture
```

```output
['table', 'chair']
```

### remove()

`remove` remove um item usando seu valor real:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.remove('chair')
furniture
```

```output
['table', 'rack', 'shelf']
```

> **Removendo itens repetidos**
>
> Se o valor aparecer múltiplas vezes na lista, apenas a primeira ocorrência do valor será removida.

### pop()

Por padrão, `pop` removerá e retornará o último item da lista. Você também pode passar o índice do elemento como um parâmetro opcional:

```python
animals = ['cat', 'bat', 'rat', 'elephant']

animals.pop()
```

```output
'elephant'
```

```python
animals
```

```output
['cat', 'bat', 'rat']
```

```python
animals.pop(0)
```

```output
'cat'
```

```python
animals
```

```output
['bat', 'rat']
```

:::quiz cheatsheet-lists-and-tuples-4
O que `pop()` faz quando chamado em uma lista?

- [ ] Apenas remove o último item
- [x] Remove e retorna um item (o último item por padrão, ou o índice especificado)
- [ ] Apenas retorna o último item sem removê-lo
- [ ] Remove todos os itens da lista

O método `pop()` remove e retorna um item. Por padrão, ele remove o último item, mas você pode passar um índice para remover um item específico.
:::

## Ordenando valores com sort()

```python
numbers = [2, 5, 3.14, 1, -7]
numbers.sort()
numbers
```

```output
[-7, 1, 2, 3.14, 5]
```

```python
furniture = ['table', 'chair', 'rack', 'shelf']
furniture.sort()
furniture
```

```output
['chair', 'rack', 'shelf', 'table']
```

Você também pode passar `True` para o argumento de palavra-chave `reverse` para fazer com que `sort()` ordene os valores em ordem inversa:

```python
furniture.sort(reverse=True)
furniture
```

```output
['table', 'shelf', 'rack', 'chair']
```

Se você precisar ordenar os valores em ordem alfabética regular, passe `str.lower` para o argumento de palavra-chave `key` na chamada do método sort():

```python
letters = ['a', 'z', 'A', 'Z']
letters.sort(key=str.lower)
letters
```

```output
['a', 'A', 'z', 'Z']
```

Você pode usar a função embutida `sorted` para retornar uma nova lista:

```python
furniture = ['table', 'chair', 'rack', 'shelf']
sorted(furniture)
```

```output
['chair', 'rack', 'shelf', 'table']
```

## O tipo de dado Tuple

> **[Tuplas vs Listas](https://stackoverflow.com/questions/1708510/list-vs-tuple-when-to-use-each)**
>
> A principal diferença entre tuplas e listas é que, enquanto as `tuplas` são objetos *imutáveis*, as `listas` são *mutáveis*. Isso significa que tuplas não podem ser alteradas enquanto as listas podem ser modificadas. Tuplas são mais eficientes em termos de memória do que as listas.

```python
furniture = ('table', 'chair', 'rack', 'shelf')

furniture[0]
```

```output
'table'
```

```python
furniture[1:3]
```

```output
('chair', 'rack')
```

```python
len(furniture)
```

```output
4
```

A principal forma como as tuplas diferem das listas é que as tuplas, como as strings, são imutáveis.

## Convertendo entre list() e tuple()

```python
tuple(['cat', 'dog', 5])
```

```output
('cat', 'dog', 5)
```

```python
list(('cat', 'dog', 5))
```

```output
['cat', 'dog', 5]
```

```python
list('hello')
```

```output
['h', 'e', 'l', 'l', 'o']
```

:::quiz cheatsheet-lists-and-tuples-5
Qual é a principal diferença entre listas e tuplas em Python?

- [ ] Listas só podem conter números, tuplas podem conter qualquer coisa
- [ ] Tuplas são mais rápidas de criar
- [x] Listas são mutáveis (podem ser alteradas), tuplas são imutáveis (não podem ser alteradas)
- [ ] Listas usam colchetes, tuplas usam chaves

Listas são mutáveis, o que significa que você pode modificá-las após a criação. Tuplas são imutáveis, o que significa que uma vez criadas, não podem ser alteradas. Ambas podem conter qualquer tipo de dado.
:::

## Links relevantes

- [Python Data Types: A Visual Guide for Beginners](/blog/python-data-types)
- [Python Comprehensions Step-by-Step](/blog/python-comprehensions-step-by-step)
- [Python Comprehensions](/cheatsheet/comprehensions)
- [The itertools Module](/modules/itertools-module)
- [list()](/builtin/list)
- [tuple()](/builtin/tuple)
- [len()](/builtin/len)

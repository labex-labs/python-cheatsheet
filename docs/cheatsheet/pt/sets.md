---
title: 'Conjuntos Python - Folha de Dicas Python'
description: 'Python vem com vários tipos de dados nativos para nos ajudar a organizar nossos dados. Essas estruturas incluem listas, dicionários, tuplas e conjuntos.'
labUrl: 'https://labex.io/pt/labs/python-python-sets-633665?course=python-cheatsheet'
---

# Conjuntos Python

Python vem equipado com vários tipos de dados integrados para nos ajudar a organizar nossos dados. Essas estruturas incluem listas, dicionários, tuplas e **conjuntos** (sets).

> **Da documentação do Python 3 [documentação](https://docs.python.org/3/tutorial/datastructures.html#sets)**
>
> Um conjunto é uma coleção não ordenada sem elementos duplicados. Usos básicos incluem teste de pertinência e eliminação de entradas duplicadas.

## Inicializando um conjunto

Existem duas maneiras de criar conjuntos: usando chaves `{}` e a função integrada `set()`

> **Conjuntos Vazios**
>
> Ao criar um conjunto, certifique-se de não usar chaves vazias `{}` ou você obterá um dicionário vazio em vez disso.

```python
# Create set using curly braces or set() function
s = {1, 2, 3}  # Using curly braces
s = set([1, 2, 3])  # Using set() constructor

# Warning: empty {} creates a dictionary, not a set
s = {}  # this will create a dictionary instead of a set
type(s)  # Returns <class 'dict'>
```

```output
<class 'dict'>
```

## Coleções não ordenadas de elementos únicos

Um conjunto remove automaticamente todos os valores duplicados.

```python
# Sets automatically remove duplicates
s = {1, 2, 3, 2, 3, 4}  # Duplicates are removed
s  # Returns {1, 2, 3, 4}
```

```output
{1, 2, 3, 4}
```

:::quiz cheatsheet-sets-1
What happens when you create a set with duplicate values?

- [x] Duplicates are automatically removed
- [ ] An error is raised
- [ ] The set keeps all duplicates
- [ ] Only the first occurrence is kept

Sets automatically remove duplicate values. A set is an unordered collection with no duplicate elements.
:::

E como um tipo de dado não ordenado, eles não podem ser indexados.

```python
s = {1, 2, 3}
s[0]
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'set' object does not support indexing
```

## set add e update

Usando o método `add()` podemos adicionar um único elemento ao conjunto.

```python
# add() method: add a single element to the set
s = {1, 2, 3}
s.add(4)  # Add element 4
s
```

```output
{1, 2, 3, 4}
```

E com `update()`, múltiplos:

```python
# update() method: add multiple elements from an iterable
s = {1, 2, 3}
s.update([2, 3, 4, 5, 6])  # Add multiple elements (duplicates ignored)
s
```

```output
{1, 2, 3, 4, 5, 6}
```

## set remove e discard

Ambos os métodos removerão um elemento do conjunto, mas `remove()` levantará um `key error` se o valor não existir.

```python
# remove() method: remove element, raises KeyError if not found
s = {1, 2, 3}
s.remove(3)  # Remove element 3
s
```

```output
{1, 2}
```

```python
s.remove(3)
```

```output
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
KeyError: 3
```

`discard()` não levantará erros.

```python
# discard() method: remove element, no error if not found
s = {1, 2, 3}
s.discard(3)  # Remove element 3 (safe, no error if missing)
s
```

```output
{1, 2}
```

```python
s.discard(3)
```

:::quiz cheatsheet-sets-2
What is the difference between `remove()` and `discard()` methods for sets?

- [ ] `remove()` removes one element, `discard()` removes all
- [ ] There is no difference
- [x] `remove()` raises an error if element doesn't exist, `discard()` does not
- [ ] `remove()` is faster

Both methods remove an element from a set, but `remove()` raises a `KeyError` if the element doesn't exist, while `discard()` does nothing if the element is missing.
:::

## set union

`union()` ou `|` criará um novo conjunto com todos os elementos dos conjuntos fornecidos.

```python
# union(): combine all elements from multiple sets (no duplicates)
s1 = {1, 2, 3}
s2 = {3, 4, 5}
s1.union(s2)  # or 's1 | s2' - returns {1, 2, 3, 4, 5}
```

```output
{1, 2, 3, 4, 5}
```

## set intersection

`intersection()` ou `&` retornará um conjunto com apenas os elementos que são comuns a todos eles.

```python
# intersection(): return elements common to all sets
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s3 = {3, 4, 5}
s1.intersection(s2, s3)  # or 's1 & s2 & s3' - returns {3}
```

```output
{3}
```

:::quiz cheatsheet-sets-3
What does `intersection()` return for sets?

- [ ] All elements from all sets
- [x] Only elements that are common to all sets
- [ ] Elements in the first set but not in others
- [ ] Elements in either set but not both

The `intersection()` method returns a set containing only elements that are present in all the sets being compared.
:::

## set difference

`difference()` ou `-` retornará apenas os elementos que são exclusivos do primeiro conjunto (conjunto invocado).

```python
# difference(): return elements in first set but not in others
s1 = {1, 2, 3}
s2 = {2, 3, 4}

s1.difference(s2)  # or 's1 - s2' - returns {1}
```

```output
{1}
```

```python
s2.difference(s1) # or 's2 - s1'
```

```output
{4}
```

## set symmetric_difference

`symmetric_difference()` ou `^` retornará todos os elementos que não são comuns entre eles.

```python
# symmetric_difference(): return elements in either set, but not both
s1 = {1, 2, 3}
s2 = {2, 3, 4}
s1.symmetric_difference(s2)  # or 's1 ^ s2' - returns {1, 4}
```

```output
{1, 4}
```

:::quiz cheatsheet-sets-4
What does `symmetric_difference()` return for two sets?

- [ ] All elements from both sets
- [ ] Only elements common to both sets
- [ ] Elements in the first set but not in the second
- [x] Elements in either set, but not in both

The `symmetric_difference()` method returns a set containing elements that are in either set, but not in both sets.
:::

## Verificar a presença de elementos várias vezes

Crie o conjunto de busca uma única vez. Filtre a lista original para manter a ordem e os valores repetidos.

```python
allowed = {"red", "blue"}
colors = ["red", "green", "blue", "red"]
print([c for c in colors if c in allowed])
```

```output
['red', 'blue', 'red']
```

## Links relevantes

- [Tipos de Dados](/cheatsheet/basics#tipos-de-dados)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [Python Lists and Tuples](/cheatsheet/lists-and-tuples)

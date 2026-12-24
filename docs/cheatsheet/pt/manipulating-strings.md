---
title: 'Manipulação de Strings - Guia Rápido Python'
description: "Um caractere de escape é criado digitando uma barra invertida \ seguida pelo caractere que você deseja inserir."
labUrl: 'https://labex.io/pt/labs/python-python-string-manipulation-633668?course=python-cheatsheet'
---

# Manipulação de Strings

## Caracteres de Escape

Um caractere de escape é criado digitando uma barra invertida `\` seguida pelo caractere que você deseja inserir.

| Caractere de Escape | Imprime como                 |
| ------------------- | ---------------------------- |
| `\'`                | Aspas simples                |
| `\"`                | Aspas duplas                 |
| `\t`                | Tabulação                    |
| `\n`                | Nova linha (quebra de linha) |
| `\\`                | Barra invertida              |
| `\b`                | Backspace                    |
| `\ooo`              | Valor octal                  |
| `\r`                | Retorno de Carro             |

```python
# Caracteres de escape: use barra invertida para inserir caracteres especiais
# \n = nova linha, \' = aspas simples
print("Hello there!\nHow are you?\nI\'m doing fine.")
```

```output
Hello there!
How are you?
I'm doing fine.
```

## Strings Brutas (Raw Strings)

Uma string bruta ignora completamente todos os caracteres de escape e imprime qualquer barra invertida que apareça na string.

```python
# String bruta (prefixo r): trata barras invertidas como caracteres literais
print(r"Hello there!\nHow are you?\nI\'m doing fine.")  # \n impresso literalmente
```

```output
Hello there!\nHow are you?\nI\'m doing fine.
```

Strings brutas são usadas principalmente para definição de [expressões regulares](/cheatsheet/regular-expressions).

:::quiz cheatsheet-manipulating-strings-1
O que uma string bruta (prefixada com `r`) faz em Python?

- [ ] Converte todos os caracteres para maiúsculas
- [x] Trata barras invertidas como caracteres literais, ignorando sequências de escape
- [ ] Remove todos os espaços em branco
- [ ] Inverte a string

Strings brutas (prefixadas com `r`) tratam barras invertidas como caracteres literais, então sequências de escape como `\n` não são interpretadas.
:::

## Strings Multilinhas

```python
print(
"""Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob"""
)
```

```output
Dear Alice,

Eve's cat has been arrested for catnapping,
cat burglary, and extortion.

Sincerely,
Bob
```

## Indexação e Fatiamento de Strings

    H   e   l   l   o       w   o   r   l   d    !
    0   1   2   3   4   5   6   7   8   9   10   11

### Indexação

```python
# Indexação de string: acessa caracteres pela posição (base 0)
spam = 'Hello world!'

spam[0]  # Retorna o primeiro caractere: 'H'
```

```output
'H'
```

```python
spam[4]
```

```output
'o'
```

```python
spam[-1]
```

```output
'!'
```

### Fatiamento (Slicing)

```python
# Fatiamento de string: extrai substring usando a sintaxe [início:fim]
spam = 'Hello world!'

spam[0:5]  # Retorna caracteres do índice 0 até 4: 'Hello'
```

```output
'Hello'
```

```python
spam[:5]
```

```output
'Hello'
```

```python
spam[6:]
```

```output
'world!'
```

```python
spam[6:-1]
```

```output
'world'
```

```python
spam[:-1]
```

```output
'Hello world'
```

```python
spam[::-1]
```

```output
'!dlrow olleH'
```

:::quiz cheatsheet-manipulating-strings-2
O que `spam[::-1]` faz com uma string?

- [ ] Retorna o primeiro caractere
- [ ] Retorna o último caractere
- [x] Inverte a string
- [ ] Remove todos os caracteres

O fatiamento `[::-1]` inverte uma string percorrendo todos os caracteres de trás para frente. O valor de passo `-1` significa "voltar".
:::

```python
fizz = spam[0:5]
fizz
```

```output
'Hello'
```

## Os operadores in e not in

```python
'Hello' in 'Hello World'
```

```output
True
```

```python
'Hello' in 'Hello'
```

```output
True
```

```python
'HELLO' in 'Hello World'
```

```output
False
```

```python
'' in 'spam'
```

```output
True
```

```python
'cats' not in 'cats and dogs'
```

```output
False
```

## upper(), lower() e title()

Transforma uma string para maiúsculas, minúsculas e formato de título:

```python
greet = 'Hello world!'
greet.upper()
```

```output
'HELLO WORLD!'
```

```python
greet.lower()
```

```output
'hello world!'
```

```python
greet.title()
```

```output
'Hello World!'
```

## Métodos isupper() e islower()

Retorna `True` ou `False` após avaliar se uma string está em maiúsculas ou minúsculas:

```python
spam = 'Hello world!'
spam.islower()
```

```output
False
```

```python
spam.isupper()
```

```output
False
```

```python
'HELLO'.isupper()
```

```output
True
```

```python
'abc12345'.islower()
```

```output
True
```

```python
'12345'.islower()
```

```output
False
```

```python
'12345'.isupper()
```

```output
False
```

## Os métodos isX de string

| Método      | Descrição                                                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| isalpha()   | retorna `True` se a string consiste apenas em letras.                                                                                |
| isalnum()   | retorna `True` se a string consiste apenas em letras e números.                                                                      |
| isdecimal() | retorna `True` se a string consiste apenas em números.                                                                               |
| isspace()   | retorna `True` se a string consiste apenas em espaços, tabulações e novas linhas.                                                    |
| istitle()   | retorna `True` se a string consiste apenas em palavras que começam com uma letra maiúscula seguida apenas por caracteres minúsculos. |

## startswith() e endswith()

```python
'Hello world!'.startswith('Hello')
```

```output
True
```

```python
'Hello world!'.endswith('world!')
```

```output
True
```

```python
'abc123'.startswith('abcdef')
```

```output
False
```

```python
'abc123'.endswith('12')
```

```output
False
```

```python
'Hello world!'.startswith('Hello world!')
```

```output
True
```

```python
'Hello world!'.endswith('Hello world!')
```

```output
True
```

:::quiz cheatsheet-manipulating-strings-3
O que `startswith()` retorna?

- [x] `True` se a string começa com a substring especificada, `False` caso contrário
- [ ] A substring que corresponde ao início
- [ ] O índice onde a substring começa
- [ ] Uma nova string sem o prefixo

O método `startswith()` retorna um valor booleano: `True` se a string começa com a substring especificada, `False` caso contrário.
:::

## join() e split()

### join()

O método `join()` pega todos os itens em um iterável, como uma [lista](/cheatsheet/lists-and-tuples), [dicionário](/cheatsheet/dictionaries), [tupla](/cheatsheet/lists-and-tuples#o-tipo-de-dado-tuple) ou [conjunto](/cheatsheet/sets), e os une em uma string. Você também pode especificar um separador.

```python
''.join(['My', 'name', 'is', 'Simon'])
```

```output
'MynameisSimon'
```

```python
', '.join(['cats', 'rats', 'bats'])
```

```output
'cats, rats, bats'
```

```python
' '.join(['My', 'name', 'is', 'Simon'])
```

```output
'My name is Simon'
```

```python
'ABC'.join(['My', 'name', 'is', 'Simon'])
```

```output
'MyABCnameABCisABCSimon'
```

### split()

O método `split()` divide uma `string` em uma `lista`. Por padrão, ele usará espaço em branco para separar os itens, mas você também pode definir outro caractere de sua escolha:

```python
'My name is Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'MyABCnameABCisABCSimon'.split('ABC')
```

```output
['My', 'name', 'is', 'Simon']
```

```python
'My name is Simon'.split('m')
```

```output
['My na', 'e is Si', 'on']
```

```python
' My  name is  Simon'.split()
```

```output
['My', 'name', 'is', 'Simon']
```

```python
' My  name is  Simon'.split(' ')
```

```output
['', 'My', '', 'name', 'is', '', 'Simon']
```

:::quiz cheatsheet-manipulating-strings-4
O que `split()` retorna quando chamado em uma string?

- [ ] Uma string
- [x] Uma lista de strings
- [ ] Uma tupla de strings
- [ ] Um dicionário

O método `split()` divide uma string em uma lista de substrings. Por padrão, ele divide em espaços em branco, mas você pode especificar um separador diferente.
:::

## Justificando texto com rjust(), ljust() e center()

```python
'Hello'.rjust(10)
```

```output
'     Hello'
```

```python
'Hello'.rjust(20)
```

```output
'               Hello'
```

```python
'Hello World'.rjust(20)
```

```output
'         Hello World'
```

```python
'Hello'.ljust(10)
```

```output
'Hello     '
```

```python
'Hello'.center(20)
```

```output
'       Hello       '
```

Um segundo argumento opcional para `rjust()` e `ljust()` especificará um caractere de preenchimento além do caractere de espaço:

```python
'Hello'.rjust(20, '*')
```

```output
'***************Hello'
```

```python
'Hello'.ljust(20, '-')
```

```output
'Hello---------------'
```

```python
'Hello'.center(20, '=')
```

```output
'=======Hello========'
```

## Removendo espaços em branco com strip(), rstrip() e lstrip()

```python
spam = '    Hello World     '
spam.strip()
```

```output
'Hello World'
```

```python
spam.lstrip()
```

```output
'Hello World     '
```

```python
spam.rstrip()
```

```output
'    Hello World'
```

```python
spam = 'SpamSpamBaconSpamEggsSpamSpam'
spam.strip('ampS')
```

```output
'BaconSpamEggs'
```

## O Método Count

Conta o número de ocorrências de um determinado caractere ou substring na string à qual é aplicado. Pode-se opcionalmente fornecer os índices de início e fim.

```python
sentence = 'one sheep two sheep three sheep four'
sentence.count('sheep')
```

```output
3
```

```python
sentence.count('e')
```

```output
9
```

```python
# retorna a contagem de 'e' após 'one sh' i.e. 6 caracteres desde o início da string
sentence.count('e', 6)
```

```output
8
```

```python
sentence.count('e', 7)
```

```output
7
```

## Método Replace

Substitui todas as ocorrências de uma determinada substring por outra substring. Pode-se opcionalmente fornecer um terceiro argumento para limitar o número de substituições. Retorna uma nova string.

```python
text = "Hello, world!"
text.replace("world", "planet")
```

```output
'Hello, planet!'
```

```python
fruits = "apple, banana, cherry, apple"
fruits.replace("apple", "orange", 1)
```

```output
'orange, banana, cherry, apple'
```

```python
sentence = "I like apples, Apples are my favorite fruit"
sentence.replace("apples", "oranges")
```

```output
'I like oranges, Apples are my favorite fruit'
```

:::quiz cheatsheet-manipulating-strings-5
O que o método `replace()` retorna?

- [ ] Modifica a string original
- [ ] Retorna `None`
- [x] Retorna uma nova string com as substituições feitas
- [ ] Retorna uma lista de strings substituídas

O método `replace()` retorna uma nova string com todas as ocorrências da substring antiga substituídas pela nova substring. A string original não é modificada.
:::

## Links Relevantes

- [format()](/builtin/format)
- [len()](/builtin/len)
- [str()](/builtin/str)
- [repr()](/builtin/repr)
- [input()](/builtin/input)
- [Formatação de Strings](/cheatsheet/string-formatting)
- [Expressões Regulares](/cheatsheet/regular-expressions)

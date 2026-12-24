---
title: 'Funções Nativas do Python - Folha de Dicas Python'
description: 'O interpretador Python possui várias funções e tipos integrados que estão sempre disponíveis.'
labUrl: 'https://labex.io/pt/labs/python-python-built-in-functions-633648?course=python-cheatsheet'
---

# Funções Embutidas do Python

O interpretador Python possui um número de funções e tipos embutidos que estão sempre disponíveis.

## Funções Embutidas do Python

| Função                                                               | Descrição                                                                     |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [abs()](/builtin/abs)                   | Retorna o valor absoluto de um número.                                        |
| [aiter()](/builtin/aiter)               | Retorna um iterador assíncrono para um iterável assíncrono.                   |
| [all()](/builtin/all)                   | Retorna True se todos os elementos do iterável forem verdadeiros.             |
| [any()](/builtin/any)                   | Retorna True se qualquer elemento do iterável for verdadeiro.                 |
| [ascii()](/builtin/ascii)               | Retorna uma string com uma representação imprimível de um objeto.             |
| [bin()](/builtin/bin)                   | Converte um número inteiro em uma string binária.                             |
| [bool()](/builtin/bool)                 | Retorna um valor Booleano.                                                    |
| [breakpoint()](/builtin/breakpoint)     | Coloca você no depurador no ponto de chamada.                                 |
| [bytearray()](/builtin/bytearray)       | Retorna um novo array de bytes.                                               |
| [bytes()](/builtin/bytes)               | Retorna um novo objeto “bytes”.                                               |
| [callable()](/builtin/callable)         | Retorna True se o argumento do objeto for chamável, False caso contrário.     |
| [chr()](/builtin/chr)                   | Retorna a string que representa um caractere.                                 |
| [classmethod()](/builtin/classmethod)   | Transforma um método em um método de classe.                                  |
| [compile()](/builtin/compile)           | Compila o código-fonte em um objeto de código ou AST.                         |
| [complex()](/builtin/complex)           | Retorna um número complexo com o valor real + imag\*1j.                       |
| [delattr()](/builtin/delattr)           | Exclui o atributo nomeado, desde que o objeto o permita.                      |
| [dict()](/builtin/dict)                 | Cria um novo dicionário.                                                      |
| [dir()](/builtin/dir)                   | Retorna a lista de nomes no escopo local atual.                               |
| [divmod()](/builtin/divmod)             | Retorna um par de números consistindo em seu quociente e resto.               |
| [enumerate()](/builtin/enumerate)       | Retorna um objeto enumerate.                                                  |
| [eval()](/builtin/eval)                 | Avalia e executa uma expressão.                                               |
| [exec()](/builtin/exec)                 | Esta função suporta a execução dinâmica de código Python.                     |
| [filter()](/builtin/filter)             | Constrói um iterador a partir de um iterável e retorna o que for verdadeiro.  |
| [float()](/builtin/float)               | Retorna um número de ponto flutuante a partir de um número ou string.         |
| [format()](/builtin/format)             | Converte um valor em uma representação “formatada”.                           |
| [frozenset()](/builtin/frozenset)       | Retorna um novo objeto frozenset.                                             |
| [getattr()](/builtin/getattr)           | Retorna o valor do atributo nomeado do objeto.                                |
| [globals()](/builtin/globals)           | Retorna o dicionário que implementa o namespace do módulo atual.              |
| [hasattr()](/builtin/hasattr)           | Retorna True se o objeto tiver o atributo nomeado.                            |
| [hash()](/builtin/hash)                 | Retorna o valor hash do objeto.                                               |
| [help()](/builtin/help)                 | Invoca o sistema de ajuda embutido.                                           |
| [hex()](/builtin/hex)                   | Converte um número inteiro em uma string hexadecimal em minúsculas.           |
| [id()](/builtin/id)                     | Retorna a “identidade” de um objeto.                                          |
| [input()](/builtin/input)               | Esta função recebe uma entrada e a converte em uma string.                    |
| [int()](/builtin/int)                   | Retorna um objeto inteiro construído a partir de um número ou string.         |
| [isinstance()](/builtin/isinstance)     | Retorna True se o argumento do objeto for uma instância de um objeto.         |
| [issubclass()](/builtin/issubclass)     | Retorna True se classe for uma subclasse de classinfo.                        |
| [iter()](/builtin/iter)                 | Retorna um objeto iterador.                                                   |
| [len()](/builtin/len)                   | Retorna o comprimento (o número de itens) de um objeto.                       |
| [list()](/builtin/list)                 | Em vez de ser uma função, list é um tipo de sequência mutável.                |
| [locals()](/builtin/locals)             | Atualiza e retorna um dicionário com a tabela de símbolos local atual.        |
| [map()](/builtin/map)                   | Retorna um iterador que aplica a função a cada item do iterável.              |
| [max()](/builtin/max)                   | Retorna o maior item em um iterável.                                          |
| [min()](/builtin/min)                   | Retorna o menor item em um iterável.                                          |
| [next()](/builtin/next)                 | Recupera o próximo item do iterador.                                          |
| [object()](/builtin/object)             | Retorna um novo objeto sem características.                                   |
| [oct()](/builtin/oct)                   | Converte um número inteiro em uma string octal.                               |
| [open()](/builtin/open)                 | Abre um arquivo e retorna um objeto de arquivo correspondente.                |
| [ord()](/builtin/ord)                   | Retorna um inteiro que representa o ponto de código Unicode de um caractere.  |
| [pow()](/builtin/pow)                   | Retorna base elevado à potência exp.                                          |
| [print()](/builtin/print)               | Imprime objetos no arquivo de fluxo de texto.                                 |
| [property()](/builtin/property)         | Retorna um atributo de propriedade.                                           |
| [repr()](/builtin/repr)                 | Retorna uma string contendo uma representação imprimível de um objeto.        |
| [reversed()](/builtin/reversed)         | Retorna um iterador reverso.                                                  |
| [round()](/builtin/round)               | Retorna o número arredondado para a precisão de ndigits após o ponto decimal. |
| [set()](/builtin/set)                   | Retorna um novo objeto set.                                                   |
| [setattr()](/builtin/setattr)           | Este é o correspondente de getattr().                                         |
| [slice()](/builtin/slice)               | Retorna um objeto fatiado representando um conjunto de índices.               |
| [sorted()](/builtin/sorted)             | Retorna uma nova lista ordenada a partir dos itens do iterável.               |
| [staticmethod()](/builtin/staticmethod) | Transforma um método em um método estático.                                   |
| [str()](/builtin/str)                   | Retorna uma versão str do objeto.                                             |
| [sum()](/builtin/sum)                   | Soma start e os itens de um iterável.                                         |
| [super()](/builtin/super)               | Retorna um objeto proxy que delega chamadas de método a um pai ou irmão.      |
| [tuple()](/builtin/tuple)               | Em vez de ser uma função, é na verdade um tipo de sequência imutável.         |
| [type()](/builtin/type)                 | Retorna o tipo de um objeto.                                                  |
| [vars()](/builtin/vars)                 | Retorna o atributo dict para qualquer outro objeto com um atributo dict.      |
| [zip()](/builtin/zip)                   | Itera sobre vários iteráveis em paralelo.                                     |
| [**import**()](/builtin/import)         | Esta função é invocada pela instrução import.                                 |

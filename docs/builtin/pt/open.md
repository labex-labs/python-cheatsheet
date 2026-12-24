---
title: 'Função Embutida Python open() - Folha de Dicas Python'
description: 'Abre um arquivo e retorna um objeto de arquivo correspondente. Se o arquivo não puder ser aberto, um OSError é levantado. Veja Leitura e Escrita de Arquivos para mais exemplos de como usar esta função.'
---

# Função built-in open() do Python

> **Da [documentação do Python 3](https://docs.python.org/3/library/functions.html#open)**
>
> Abre o arquivo e retorna um objeto de arquivo correspondente. Se o arquivo não puder ser aberto, um OSError é levantado. Veja [Leitura e Escrita de Arquivos](/cheatsheet/file-directory-path) para mais exemplos de como usar esta função.

## Introdução

A função `open()` em Python é usada para abrir um arquivo e retorna um objeto de arquivo. É a maneira padrão de interagir com arquivos no seu sistema. Você pode especificar o modo para abrir o arquivo, como leitura, escrita ou anexação.

## Exemplos

```python
# Abre um arquivo totalmente novo (no modo 'x' levantará um erro se já existir)
spam = open('spam.txt', mode='x')
spam.write('Minha primeira linha\n\n')
spam.close()
```

```python
# Anexa ao arquivo e fecha automaticamente depois
with open('spam.txt', mode='a') as spam:
    spam.write('Minha segunda linha')
```

```python
with open('spam.txt') as spam:
    content = spam.read()
    print(content)
```

```output
Minha primeira linha

Minha segunda linha
```

## Links Relevantes

- [Cheat Sheet: Leitura e Escrita de Arquivos](/cheatsheet/reading-and-writing-files)
- [Cheat Sheet: Caminho de Arquivo e Diretório](/cheatsheet/file-directory-path)
- [Cheat Sheet: Gerenciadores de Contexto (instrução with)](/cheatsheet/context-manager)
- [Blog: Essenciais do Pathlib](/blog/python-pathlib-essentials)
- [Módulo: os](/modules/os-module)
- [Módulo: pathlib](/modules/pathlib-module)

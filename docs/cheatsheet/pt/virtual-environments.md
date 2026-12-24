---
title: 'Ambientes Virtuais Python - Folha de Dicas Python'
description: 'O uso de um Ambiente Virtual é testar código Python em ambientes encapsulados e também evitar preencher a instalação base do Python com bibliotecas que podemos usar para apenas um projeto.'
labUrl: 'https://labex.io/pt/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# Ambiente Virtual

O uso de um Ambiente Virtual é para testar código python em ambientes encapsulados e também para evitar preencher a instalação base do Python com bibliotecas que podemos usar para apenas um projeto.

## venv

`venv` é o módulo da biblioteca padrão para criar ambientes virtuais no Python 3.3+. Ele é embutido no Python, então nenhuma instalação é necessária.

1. Criar um ambiente virtual

```bash
python -m venv venv
```

Ou em alguns sistemas:

```bash
python3 -m venv venv
```

Isso cria um diretório `venv` na sua pasta atual contendo o ambiente virtual.

:::quiz cheatsheet-virtual-environments-1
Qual comando é usado para criar um ambiente virtual usando `venv`?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

O comando `python -m venv venv` cria um ambiente virtual. O flag `-m` executa o módulo venv, e `venv` no final é o nome do diretório a ser criado.
:::

2. Ativar o ambiente virtual

No Linux/macOS:

```bash
source venv/bin/activate
```

No Windows:

```bash
venv\Scripts\activate
```

Uma vez ativado, você verá `(venv)` no início do seu prompt de comando, indicando que o ambiente virtual está ativo.

:::quiz cheatsheet-virtual-environments-2
Como você ativa um ambiente virtual no Linux/macOS?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

No Linux/macOS, você ativa um ambiente virtual usando `source venv/bin/activate`. No Windows, você usaria `venv\Scripts\activate`.
:::

3. Instalar pacotes

Com o ambiente virtual ativado, instale pacotes usando pip:

```bash
pip install package_name
```

Pacotes instalados serão específicos para este ambiente virtual.

4. Desativar o ambiente virtual

Para sair do ambiente virtual:

```bash
deactivate
```

O prefixo `(venv)` desaparecerá do seu prompt de comando.

:::quiz cheatsheet-virtual-environments-3
Qual é o principal propósito de usar um ambiente virtual?

- [x] Isolar as dependências do projeto e evitar preencher a instalação base do Python
- [ ] Fazer o Python rodar mais rápido
- [ ] Criptografar código Python
- [ ] Compilar Python para código de máquina

Ambientes virtuais permitem que você teste código Python em ambientes encapsulados e evite preencher a instalação base do Python com bibliotecas que podem ser usadas apenas para um projeto. Isso ajuda a gerenciar dependências por projeto.
:::

## virtualenv

1. Instalar virtualenv

```bash
pip install virtualenv
```

1. Instalar virtualenvwrapper-win (Windows)

```bash
pip install virtualenvwrapper-win
```

Uso:

1. Criar um Ambiente Virtual chamado `HelloWorld`

```bash
mkvirtualenv HelloWorld
```

Tudo o que instalarmos agora será específico para este projeto. E disponível para os projetos que conectarmos a este ambiente.

1. Definir Diretório do Projeto

Para vincular nosso virtualenv ao nosso diretório de trabalho atual, simplesmente digitamos:

```bash
setprojectdir .
```

1. Desativar

Para mudar para outra coisa na linha de comando, digite `deactivate` para desativar seu ambiente.

```bash
deactivate
```

Note como os parênteses desaparecem.

1. Workon

Abra o prompt de comando e digite `workon HelloWorld` para ativar o ambiente e mover para a pasta raiz do seu projeto

```bash
workon HelloWorld
```

## Poetry

Crie um projeto com [Poetry](https://python-poetry.org/docs/). Adicione as ferramentas de teste ao grupo de desenvolvimento. Inclua `pyproject.toml` e `poetry.lock` no repositório para que a equipe possa executar `poetry install`.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

Obtenha o caminho do interpretador na pasta do projeto. No VS Code, execute `Python: Select Interpreter` e selecione esse caminho. Após criar os testes, execute o último comando.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **Do [site do Pipenv](https://pipenv.pypa.io/en/latest/)**
>
> Pipenv é uma ferramenta que visa trazer o melhor de todos os mundos de empacotamento (bundler, composer, npm, cargo, yarn, etc.) para o mundo Python. O Windows é um cidadão de primeira classe, em nosso mundo.

1. Instalar pipenv

```bash
pip install pipenv
```

2. Entre no diretório do seu Projeto e instale os Pacotes para seu projeto

```bash
cd my_project
pipenv install <package>
```

Pipenv instalará seu pacote e criará um Pipfile para você no diretório do seu projeto. O Pipfile é usado para rastrear quais dependências seu projeto precisa caso você precise reinstalá-las.

3. Desinstalar Pacotes

```bash
pipenv uninstall <package>
```

4. Ativar o Ambiente Virtual associado ao seu projeto Python

```bash
pipenv shell
```

5. Sair do Ambiente Virtual

```bash
exit
```

Encontre mais informações e um vídeo em [docs.pipenv.org](https://docs.pipenv.org/).

## Anaconda

> **[Anaconda](https://anaconda.com/) é outra ferramenta popular para gerenciar pacotes python.**
>
> Onde pacotes, notebooks, projetos e ambientes são compartilhados. Seu lugar para hospedagem pública gratuita de pacotes conda.

Uso:

1. Criar um Ambiente Virtual

```bash
conda create -n HelloWorld
```

2. Para usar o Ambiente Virtual, ative-o por:

```bash
conda activate HelloWorld
```

Tudo o que for instalado agora será específico para o projeto HelloWorld

3. Sair do Ambiente Virtual

```bash
conda deactivate
```

## uv

O [uv](https://docs.astral.sh/uv/guides/projects/) cria o ambiente quando necessário. Use `uv add` para adicionar dependências e `uv run` para executar comandos nesse ambiente.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

Inclua `pyproject.toml` e `uv.lock` no repositório. Após a clonagem, `uv sync --locked` restaura o ambiente e falha se o arquivo de bloqueio precisar de atualização.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

Para um script independente, registre a versão do Python e as dependências no próprio arquivo. Execute os comandos em uma pasta vazia.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## Links Relevantes

- [Empacotamento](/cheatsheet/packaging)
- [import()](/builtin/import)

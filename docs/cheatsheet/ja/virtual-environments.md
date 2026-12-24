---
title: 'Python 仮想環境 - Python チートシート'
description: '仮想環境の使用は、Python コードを分離された環境でテストし、単一プロジェクトでのみ使用するライブラリで基本の Python インストールを埋め尽くすのを避けるためです。'
labUrl: 'https://labex.io/ja/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# 仮想環境

仮想環境を使用する目的は、カプセル化された環境で Python コードをテストすること、および単一のプロジェクトでのみ使用する可能性のあるライブラリでベースの Python インストールを埋め尽くすことを避けることです。

## venv

`venv` は、Python 3.3 以降で仮想環境を作成するための標準ライブラリモジュールです。Python に組み込まれているため、インストールは不要です。

1. 仮想環境の作成

```bash
python -m venv venv
```

または、システムによっては：

```bash
python3 -m venv venv
```

これにより、現在のフォルダー内に仮想環境を含む `venv` ディレクトリが作成されます。

:::quiz cheatsheet-virtual-environments-1
`venv` を使用して仮想環境を作成するために使用されるコマンドは何ですか？

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

コマンド `python -m venv venv` は仮想環境を作成します。`-m` フラグは venv モジュールを実行し、末尾の `venv` は作成するディレクトリ名です。
:::

2. 仮想環境のアクティベート

Linux/macOS の場合：

```bash
source venv/bin/activate
```

Windows の場合：

```bash
venv\Scripts\activate
```

アクティベートされると、コマンドプロンプトの先頭に `(venv)` と表示され、仮想環境がアクティブであることを示します。

:::quiz cheatsheet-virtual-environments-2
Linux/macOS で仮想環境をアクティベートするにはどうすればよいですか？

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

Linux/macOS では、`source venv/bin/activate` を使用して仮想環境をアクティベートします。Windows では `venv\Scripts\activate` を使用します。
:::

3. パッケージのインストール

仮想環境がアクティブな状態で、pip を使用してパッケージをインストールします。

```bash
pip install package_name
```

インストールされたパッケージはこの仮想環境に固有のものになります。

4. 仮想環境のディアクティベート

仮想環境を終了するには：

```bash
deactivate
```

コマンドプロンプトから `(venv)` プレフィックスが消えます。

:::quiz cheatsheet-virtual-environments-3
仮想環境を使用する主な目的は何ですか？

- [x] プロジェクトの依存関係を分離し、ベースの Python インストールが埋め尽くされるのを避けるため
- [ ] Python の実行速度を向上させるため
- [ ] Python コードを暗号化するため
- [ ] Python を機械語にコンパイルするため

仮想環境を使用すると、カプセル化された環境で Python コードをテストし、単一のプロジェクトでのみ使用する可能性のあるライブラリでベースの Python インストールを埋め尽くすことを避けることができます。これはプロジェクトごとの依存関係の管理に役立ちます。
:::

## virtualenv

1. virtualenv のインストール

```bash
pip install virtualenv
```

1. virtualenvwrapper-win のインストール (Windows)

```bash
pip install virtualenvwrapper-win
```

使用方法：

1. `HelloWorld` という名前の仮想環境の作成

```bash
mkvirtualenv HelloWorld
```

ここでインストールするものはすべてこのプロジェクト固有のものになります。そして、この環境に接続するプロジェクトでも利用可能になります。

1. プロジェクトディレクトリの設定

仮想環境を現在の作業ディレクトリにバインドするには、単に以下を入力します。

```bash
setprojectdir .
```

1. ディアクティベート

コマンドラインで別の作業に移るには、`deactivate` と入力して環境をディアクティベートします。

```bash
deactivate
```

括弧が消えることに注意してください。

1. Workon

コマンドプロンプトを開き、`workon HelloWorld` と入力して環境をアクティベートし、プロジェクトのルートフォルダーに移動します。

```bash
workon HelloWorld
```

## Poetry

[Poetry](https://python-poetry.org/docs/) でプロジェクトを作成し、テストツールを開発用グループに追加します。`pyproject.toml` と `poetry.lock` をコミットすると、チームで `poetry install` を使えます。

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

プロジェクトのフォルダでインタープリタのパスを調べ、VS Code の `Python: Select Interpreter` で選択します。テストを追加したら最後のコマンドで実行します。

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **[Pipenv ウェブサイト](https://pipenv.pypa.io/en/latest/)より**
>
> Pipenv は、すべてのパッケージングの世界（bundler、composer、npm、cargo、yarn など）の最高のものをもたらすことを目指したツールであり、Python の世界にもたらします。Windows は私たちの世界では一流の市民です。

1. pipenv のインストール

```bash
pip install pipenv
```

2. プロジェクトディレクトリに入り、プロジェクトのパッケージをインストールします

```bash
cd my_project
pipenv install <package>
```

Pipenv はパッケージをインストールし、プロジェクトのディレクトリに Pipfile を作成します。Pipfile は、依存関係を再インストールする必要がある場合に備えて、プロジェクトが必要とする依存関係を追跡するために使用されます。

3. パッケージのアンインストール

```bash
pipenv uninstall <package>
```

4. Python プロジェクトに関連付けられた仮想環境のアクティベート

```bash
pipenv shell
```

5. 仮想環境の終了

```bash
exit
```

[docs.pipenv.org](https://docs.pipenv.org/) で詳細情報とビデオを見つけてください。

## Anaconda

> **[Anaconda](https://anaconda.com/) は Python パッケージを管理するためのもう一つの人気のあるツールです。**
>
> パッケージ、ノートブック、プロジェクト、環境が共有される場所。無料のパブリック conda パッケージホスティングのためのあなたの場所。

使用方法：

1. 仮想環境の作成

```bash
conda create -n HelloWorld
```

2. 仮想環境を使用するには、次のようにアクティベートします。

```bash
conda activate HelloWorld
```

ここでインストールされるものはすべてプロジェクト HelloWorld に固有のものになります。

3. 仮想環境の終了

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/) は必要に応じて環境を作成します。`uv add` で依存関係を追加し、`uv run` で環境内のコマンドを実行します。

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

`pyproject.toml` と `uv.lock` をコミットします。クローン後に `uv sync --locked` で環境を復元できます。ロックファイルの更新が必要な場合はエラーになります。

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

単独のスクリプトでは、Python のバージョンと依存関係をファイル内に記録できます。空のフォルダで次のコマンドを実行します。

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## 関連リンク

- [Packaging](/cheatsheet/packaging)
- [import()](/builtin/import)

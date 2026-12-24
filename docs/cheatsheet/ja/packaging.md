---
title: 'Python パッケージング - Python チートシート'
description: 'setup.py と pyproject.toml を使用した Python プロジェクトのパッケージング方法を学習します。PEP-517、PEP-518、PEP-660 仕様に基づく最新の Python パッケージングアプローチを理解します。'
labUrl: 'https://labex.io/ja/labs/python-python-setup-py-633666?course=python-cheatsheet'
---

# Python パッケージング

> **「物議を醸す」意見**
>
> Python パッケージをパッケージ化および配布するために`setup.py`を使用することは、時々非常に困難になることがあります。 [Poetry](https://python-poetry.org/)や[UV](https://docs.astral.sh/uv/)のような最新のツールは、パッケージングを**ずっと簡単に**するだけでなく、依存関係を非常に便利に管理するのにも役立ちます。特に UV は、従来のツールよりも 10〜100 倍高速である点で注目に値します。

Poetry に関する詳細情報が必要な場合は、次の記事を読むことができます。

- [Poetry と VSCode を使った Python プロジェクト。パート 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Poetry と VSCode を使った Python プロジェクト。パート 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Poetry と VSCode を使った Python プロジェクト。パート 3](/blog/python-projects-with-poetry-and-vscode-part-3)

超高速 Python パッケージマネージャーである UV の包括的なガイドについては、[UV: 超高速 Python パッケージマネージャー](/blog/python-uv-package-manager)をお読みください。

## はじめに

Python パッケージングとは、Python プロジェクトを配布およびインストールできるように準備するプロセスです。主なアプローチは 2 つあります。従来の`setup.py`メソッドと、PEP-517、PEP-518、および PEP-660 で定義されている最新の`pyproject.toml`アプローチです。

プロジェクト構造を管理するために不可欠なファイルおよびディレクトリパスの処理に関する包括的なガイドについては、[ファイルとディレクトリのパス](/cheatsheet/file-directory-path)ページを参照してください。

## 従来の アプローチ：setup.py

`setup.py`ファイルは、従来の Python プロジェクトの中心です。プロジェクトに関するすべてのメタデータを記述します。プロジェクトにリッチなメタデータセットを与えるために追加できるフィールドはかなりありますが、必須フィールドは名前、バージョン、パッケージの 3 つだけです。名前フィールドは、パッケージを Python Package Index (PyPI) で公開したい場合、一意である必要があります。バージョンフィールドは、プロジェクトの異なるリリースを追跡します。パッケージのフィールドは、プロジェクト内のどこに Python ソースコードを配置したかを記述します。

これにより、Python パッケージを簡単にインストールできます。多くの場合、次のように記述するだけで十分です。

```bash
python setup.py install
```

そしてモジュールが自己インストールされます。

### 例：setup.py

最初の setup.py にはライセンスに関する情報も含まれ、`long_description`フィールドに README.txt ファイルを再利用します。これは次のように表示されます。

```python
# setup.py: define package metadata for distribution
from distutils.core import setup
setup(
   name='pythonCheatsheet',  # Package name (must be unique on PyPI)
   version='0.1',  # Version number
   packages=['pipenv',],  # List of packages to include
   license='MIT',  # License type
   long_description=open('README.txt').read(),  # Read description from file
)
```

:::quiz cheatsheet-packaging-1
`setup.py`ファイルにおける 3 つの必須フィールドは何ですか？

- [ ] name, author, license
- [ ] name, description, packages
- [x] name, version, packages
- [ ] name, version, license

`setup.py`の 3 つの必須フィールドは、`name`（パッケージ名、PyPI で一意である必要があります）、`version`（リリースを追跡）、および`packages`（Python ソースコードの場所を記述）です。
:::

## 最新の アプローチ：pyproject.toml

`pyproject.toml`ファイルは、Python プロジェクト構成の最新の標準です（PEP-517、PEP-518、PEP-660）。ビルドシステムの要件とプロジェクトのメタデータを単一の宣言的なファイル形式で指定するための統一された方法を提供します。

### pyproject.toml の利点

- **宣言的**: すべてのプロジェクトメタデータが一箇所に
- **ビルドシステムに依存しない**: setuptools、poetry、flit、その他のビルドバックエンドと連携
- **コード実行なし**: setup.py よりも安全で予測可能
- **標準化**: より良いツールサポートのために PEP 標準に従う

### 例：pyproject.toml

setuptools を使用した基本的な`pyproject.toml`の例を次に示します。

```toml
[build-system]
requires = ["setuptools>=61.0", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "pythonCheatsheet"
version = "0.1"
description = "A Python cheatsheet package"
readme = "README.txt"
requires-python = ">=3.8"
license = {text = "MIT"}
authors = [
    {name = "Your Name", email = "your.email@example.com"}
]
classifiers = [
    "Programming Language :: Python :: 3",
    "License :: OSI Approved :: MIT License",
]

[project.optional-dependencies]
dev = [
    "pytest>=7.0",
    "black>=22.0",
]
```

### pyproject.toml からのインストール

`pyproject.toml`を使用すると、pip を使用してパッケージをインストールできます。

```bash
pip install .
```

または編集可能モードで：

```bash
pip install -e .
```

:::quiz cheatsheet-packaging-2
`pyproject.toml`が`setup.py`よりも優れている主な利点は何ですか？

- [ ] 実行が速いこと
- [x] 宣言的であり、安全（コード実行なし）、PEP 標準に従っていること
- [ ] 設定が少なくて済むこと
- [ ] Python 3.10+ でのみ動作すること

`pyproject.toml`アプローチは宣言的（すべてのメタデータが一箇所）、`setup.py`のようにコードを実行しないため安全であり、より良いツールサポートのために PEP 標準（PEP-517、PEP-518、PEP-660）に従っています。
:::

## 適切なアプローチの選択

- **`setup.py`を使用する**: レガシープロジェクトを扱っている場合、または細かい制御が必要な場合
- **`pyproject.toml`を使用する**: 新しいプロジェクトの場合（推奨）、最新の標準であり、より良いツールサポートを提供するため

詳細については、[公式ドキュメント](http://docs.python.org/3.11/install/index.html)をご覧ください。

## 関連リンク

- [仮想環境](/cheatsheet/virtual-environments)
- [ファイルとディレクトリのパス](/cheatsheet/file-directory-path)
- [UV: 超高速 Python パッケージマネージャー](/blog/python-uv-package-manager)
- [Poetry と VSCode を使った Python プロジェクト。パート 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [Poetry と VSCode を使った Python プロジェクト。パート 2](/blog/python-projects-with-poetry-and-vscode-part-2)
- [Poetry と VSCode を使った Python プロジェクト。パート 3](/blog/python-projects-with-poetry-and-vscode-part-3)
- [import()](/builtin/import)

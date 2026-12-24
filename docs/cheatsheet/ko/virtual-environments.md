---
title: 'Python 가상 환경 - Python 치트 시트'
description: '가상 환경 사용은 코드를 격리된 환경에서 테스트하고, 단일 프로젝트에만 사용할 라이브러리로 기본 Python 설치를 채우는 것을 방지하기 위함입니다.'
labUrl: 'https://labex.io/ko/labs/python-python-virtual-environments-633669?course=python-cheatsheet'
---

# 가상 환경

가상 환경의 사용 목적은 캡슐화된 환경에서 python 코드를 테스트하고, 단 하나의 프로젝트에만 사용할 수 있는 라이브러리로 기본 Python 설치를 채우는 것을 피하기 위함입니다.

## venv

`venv`는 Python 3.3 이상에서 가상 환경을 생성하기 위한 표준 라이브러리 모듈입니다. Python 에 내장되어 있어 별도의 설치가 필요하지 않습니다.

1. 가상 환경 생성

```bash
python -m venv venv
```

또는 일부 시스템에서는:

```bash
python3 -m venv venv
```

이것은 현재 폴더에 가상 환경을 포함하는 `venv` 디렉토리를 생성합니다.

:::quiz cheatsheet-virtual-environments-1
`venv`를 사용하여 가상 환경을 만드는 데 사용되는 명령어는 무엇입니까?

- [x] `python -m venv venv`
- [ ] `python create venv`
- [ ] `venv create`
- [ ] `python venv new`

`python -m venv venv` 명령어는 가상 환경을 생성합니다. `-m` 플래그는 venv 모듈을 실행하며, 마지막의 `venv`는 생성할 디렉토리 이름입니다.
:::

2. 가상 환경 활성화

Linux/macOS의 경우:

```bash
source venv/bin/activate
```

Windows 의 경우:

```bash
venv\Scripts\activate
```

활성화되면 명령 프롬프트 시작 부분에 `(venv)`가 표시되어 가상 환경이 활성화되었음을 나타냅니다.

:::quiz cheatsheet-virtual-environments-2
Linux/macOS에서 가상 환경을 활성화하는 방법은 무엇입니까?

- [ ] `activate venv`
- [x] `source venv/bin/activate`
- [ ] `venv activate`
- [ ] `python venv activate`

Linux/macOS에서는 `source venv/bin/activate`를 사용하여 가상 환경을 활성화합니다. Windows 에서는 `venv\Scripts\activate`를 사용합니다.
:::

3. 패키지 설치

가상 환경이 활성화된 상태에서 pip 을 사용하여 패키지를 설치합니다:

```bash
pip install package_name
```

설치된 패키지는 이 가상 환경에만 국한됩니다.

4. 가상 환경 비활성화

가상 환경을 종료하려면:

```bash
deactivate
```

명령 프롬프트에서 `(venv)` 접두사가 사라집니다.

:::quiz cheatsheet-virtual-environments-3
가상 환경을 사용하는 주된 목적은 무엇입니까?

- [x] 프로젝트 종속성을 격리하고 기본 Python 설치가 채워지는 것을 방지하기 위함
- [ ] Python 실행 속도를 높이기 위함
- [ ] Python 코드를 암호화하기 위함
- [ ] Python 을 기계어 코드로 컴파일하기 위함

가상 환경을 사용하면 캡슐화된 환경에서 Python 코드를 테스트하고, 단 하나의 프로젝트에만 사용될 수 있는 라이브러리로 기본 Python 설치를 채우는 것을 방지할 수 있습니다. 이는 프로젝트별 종속성 관리에 도움이 됩니다.
:::

## virtualenv

1. virtualenv 설치

```bash
pip install virtualenv
```

1. virtualenvwrapper-win 설치 (Windows)

```bash
pip install virtualenvwrapper-win
```

사용법:

1. `HelloWorld`라는 가상 환경 생성

```bash
mkvirtualenv HelloWorld
```

이제 설치하는 모든 것은 이 프로젝트에만 국한됩니다. 그리고 이 환경에 연결하는 프로젝트에서 사용할 수 있습니다.

1. 프로젝트 디렉토리 설정

가상 환경을 현재 작업 디렉토리와 연결하려면 단순히 다음을 입력합니다:

```bash
setprojectdir .
```

1. 비활성화

명령줄에서 다른 작업으로 이동하려면 `deactivate`를 입력하여 환경을 비활성화합니다.

```bash
deactivate
```

괄호가 사라지는 것을 확인하십시오.

1. Workon

명령 프롬프트를 열고 `workon HelloWorld`를 입력하여 환경을 활성화하고 프로젝트 루트 폴더로 이동합니다.

```bash
workon HelloWorld
```

## Poetry

[Poetry](https://python-poetry.org/docs/)로 프로젝트를 만들고 테스트 도구를 개발 그룹에 추가하세요. `pyproject.toml`과 `poetry.lock`을 커밋하면 팀원이 `poetry install`로 의존성을 설치할 수 있습니다.

```bash
poetry new demo
cd demo
poetry add requests
poetry add --group dev pytest
poetry run python -c "import requests"
```

### VS Code

프로젝트 폴더에서 인터프리터 경로를 확인합니다. VS Code에서 `Python: Select Interpreter`를 실행해 해당 경로를 선택하세요. 테스트를 추가한 후 마지막 명령으로 실행합니다.

```bash
poetry env info --executable
poetry run pytest
```

## Pipenv

> **[Pipenv 웹사이트](https://pipenv.pypa.io/en/latest/)에서 발췌**
>
> Pipenv 는 모든 패키징 세계 (bundler, composer, npm, cargo, yarn 등) 의 최고를 Python 세계로 가져오는 것을 목표로 하는 도구입니다. Windows 는 우리 세계에서 일류 시민입니다.

1. pipenv 설치

```bash
pip install pipenv
```

2. 프로젝트 디렉토리로 이동하여 프로젝트에 필요한 패키지 설치

```bash
cd my_project
pipenv install <package>
```

Pipenv 는 패키지를 설치하고 프로젝트 디렉토리에 Pipfile 을 생성합니다. Pipfile 은 프로젝트에 필요한 종속성을 추적하는 데 사용되므로 다시 설치해야 할 경우 사용할 수 있습니다.

3. 패키지 제거

```bash
pipenv uninstall <package>
```

4. Python 프로젝트와 연결된 가상 환경 활성화

```bash
pipenv shell
```

5. 가상 환경 종료

```bash
exit
```

[docs.pipenv.org](https://docs.pipenv.org/)에서 더 많은 정보와 비디오를 찾아보십시오.

## Anaconda

> **[Anaconda](https://anaconda.com/)는 Python 패키지를 관리하는 또 다른 인기 있는 도구입니다.**
>
> 패키지, 노트북, 프로젝트 및 환경이 공유되는 곳입니다. 무료 공개 conda 패키지 호스팅을 위한 귀하의 장소입니다.

사용법:

1. 가상 환경 생성

```bash
conda create -n HelloWorld
```

2. 가상 환경을 사용하려면 다음을 통해 활성화합니다:

```bash
conda activate HelloWorld
```

이제 설치되는 모든 것은 HelloWorld 프로젝트에만 국한됩니다.

3. 가상 환경 종료

```bash
conda deactivate
```

## uv

[uv](https://docs.astral.sh/uv/guides/projects/)는 필요할 때 프로젝트 환경을 만듭니다. `uv add`로 의존성을 추가하고 `uv run`으로 환경 안에서 명령을 실행하세요.

```bash
uv init demo
cd demo
uv add requests
uv add --dev pytest
uv run python -c "import requests"
```

`pyproject.toml`과 `uv.lock`을 커밋합니다. 복제 후 `uv sync --locked`로 환경을 복원합니다. 잠금 파일을 갱신해야 하면 오류가 발생합니다.

```bash
uv sync --locked
uv run --locked python -V
```

### uv run --script

단독 스크립트는 파일 자체에 Python 버전과 의존성을 기록할 수 있습니다. 빈 폴더에서 다음 명령을 실행하세요.

```bash
uv init --script report.py --python 3.12
uv add --script report.py requests
uv run --script report.py
```

## 관련 링크

- [패키징](/cheatsheet/packaging)
- [import()](/builtin/import)

---
title: Python JSON and YAML - Python Cheat Sheet
description: "Read and write JSON and YAML in Python. Compare the two formats and see how to convert structured data to and from Python objects."
labUrl: https://labex.io/labs/python-python-json-and-yaml-633659?course=python-cheatsheet
---

# JSON and YAML

## JSON

JSON stands for JavaScript Object Notation and is a lightweight format for storing and transporting data. JSON is often used when data is sent from a server to a web page.

```python
# Read JSON file: json.load() parses JSON from file object
import json
with open("filename.json", "r") as f:  # Open file in read mode
    content = json.load(f)  # Parse JSON and return Python dict/list
```

Write a JSON file with:

```python
# Write JSON file: json.dump() writes Python object as JSON
import json

content = {"name": "Joe", "age": 20}
with open("filename.json", "w") as f:  # Open file in write mode
    json.dump(content, f, indent=2)  # Write JSON with 2-space indentation
```

:::quiz cheatsheet-json-yaml-1
Which function is used to write a Python dictionary to a JSON file?

- [ ] `json.write()`
- [x] `json.dump()`
- [ ] `json.save()`
- [ ] `json.export()`

The `json.dump()` function writes a Python object (like a dictionary) to a JSON file. `json.load()` is used to read JSON files.
:::

## YAML

Compared to JSON, YAML allows a much better human maintainability and gives ability to add comments. It is a convenient choice for configuration files where a human will have to edit.

There are two main libraries allowing access to YAML files:

- [PyYaml](https://pypi.python.org/pypi/PyYAML)
- [Ruamel.yaml](https://pypi.python.org/pypi/ruamel.yaml)

Install them using `pip install` in your virtual environment.

The first one is easier to use but the second one, Ruamel, implements much better the YAML
specification, and allow for example to modify a YAML content without altering comments.

Open a YAML file with:

```python
# Read YAML file using ruamel.yaml library
from ruamel.yaml import YAML

with open("filename.yaml") as f:
    yaml=YAML()  # Create YAML parser instance
    yaml.load(f)  # Parse YAML and return Python dict/list
```

:::quiz cheatsheet-json-yaml-2
What is one advantage of YAML over JSON?

- [ ] YAML files are smaller
- [ ] YAML is faster to parse
- [x] YAML allows comments and is more human-readable
- [ ] YAML is built into Python

YAML allows comments and is more human-readable than JSON, making it a convenient choice for configuration files that humans need to edit.
:::

## Anyconfig

[Anyconfig](https://pypi.python.org/pypi/anyconfig) is a very handy package, allowing to abstract completely the underlying configuration file format. It allows to load a Python dictionary from JSON, YAML, TOML, and so on.

Install it with:

```bash
pip install anyconfig
```

Usage:

```python
# anyconfig: load configuration files in various formats (JSON, YAML, TOML, etc.)
import anyconfig
conf1 = anyconfig.load("/path/to/foo/conf.d/a.yml")  # Auto-detects format
```

:::quiz cheatsheet-json-yaml-3
What does the anyconfig library allow you to do?

- [x] Load configuration files in various formats (JSON, YAML, TOML) without specifying the format
- [ ] Convert between different configuration formats
- [ ] Validate configuration file syntax
- [ ] Encrypt configuration files

The anyconfig library abstracts the underlying configuration file format, allowing you to load Python dictionaries from JSON, YAML, TOML, and other formats without needing to know which format is being used.
:::

## Relevant links

- [Reading and Writing Files](/cheatsheet/reading-and-writing-files)
- [Python Dictionaries](/cheatsheet/dictionaries)
- [The json Module](/modules/json-module)
- [10 Essential File System Operations Every Developer Should Know](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [dict()](/builtin/dict)

---
title: 'Встроенная функция Python __import__() - Справочник по Python'
description: 'Эта функция вызывается оператором import. Ее можно заменить [...] для изменения семантики оператора импорта, но это крайне не рекомендуется, так как обычно проще использовать хуки импорта [...]. Прямое использование __import__() также не рекомендуется в пользу importlib.import_module().'
---

# Встроенная функция Python `__import__`

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#import__)**
>
> Эта функция вызывается оператором import. Ее можно заменить [...] для изменения семантики оператора import, но это настоятельно не рекомендуется, поскольку обычно проще использовать хуки импорта [...]. Прямое использование __import__() также не рекомендуется в пользу importlib.import_module().

## Введение

Встроенная функция `__import__()` — это базовая функция, которая вызывается оператором `import`. Хотя возможно использовать ее напрямую, это, как правило, не рекомендуется. Для динамического импорта модулей рекомендуется использовать функцию `importlib.import_module()`.

### Пример

Вот как можно использовать `__import__()` для динамического импорта модуля `math`:

```python
# Динамический импорт модуля 'math'
math_module = __import__('math')

# Теперь вы можете использовать его как обычный импорт
print(math_module.sqrt(4))
```

```output
2.0
```

Однако рекомендуемый способ с использованием `importlib`:

```python
import importlib

math_module = importlib.import_module('math')
print(math_module.sqrt(4))
```

```output
2.0
```

## Соответствующие ссылки

- [Модуль importlib](https://docs.python.org/3/library/importlib.html)
- [Packaging](/cheatsheet/packaging)
- [Проекты Python с Poetry и VS Code (Часть 1)](/blog/python-projects-with-poetry-and-vscode-part-1)
- [globals()](/builtin/globals)
- [locals()](/builtin/locals)

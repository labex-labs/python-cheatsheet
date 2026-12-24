---
title: Python Main function - Python Cheat Sheet
description: "See when Python sets __name__ to \"__main__\" and how to run code as a script without executing it when another module imports the file."
labUrl: https://labex.io/labs/python-python-main-function-633661?course=python-cheatsheet
---

# Main top-level script environment

## What is it

`__main__` is the name of the scope in which top-level code executes.
A module’s **name** is set equal to `__main__` when read from standard input, a script, or from an interactive prompt.

A module can discover whether it is running in the main scope by checking its own `__name__`, which allows a common idiom for conditionally executing code in a module. When it is run as a script or with `python -m` but not when it is imported:

```python
# __name__ == "__main__": check if script is run directly (not imported)
if __name__ == "__main__":  # True when run as script, False when imported
    # execute only if run as a script
    main()
```

For a package, the same effect can be achieved by including a **main**.py module, the contents of which will be executed when the module is run with -m.

For example, we are developing a script designed to be used as a module, we should do:

```python
# Example: function can be imported, but test code only runs when executed directly
def add(a, b):
    return a+b

if __name__ == "__main__":  # Only runs when file is executed, not when imported
    add(3, 5)
```

:::quiz cheatsheet-main-1
What is the value of `__name__` when a Python file is run directly as a script?

- [ ] The filename
- [x] `"__main__"`
- [ ] `None`
- [ ] `True`

When a Python file is run directly as a script, `__name__` is set to `"__main__"`. When the file is imported as a module, `__name__` is set to the module's name.
:::

## Advantages

1. Every Python module has it’s `__name__` defined and if this is `__main__`, it implies that the module is run standalone by the user, and we can do corresponding appropriate actions.
2. If you import this script as a module in another script, the **name** is set to the name of the script/module.
3. Python files can act as either reusable modules, or as standalone programs.
4. `if __name__ == "__main__":` is used to execute some code only if the file is run directly, and is not being imported.

:::quiz cheatsheet-main-2
What is the main purpose of using `if __name__ == "__main__":`?

- [x] To execute code only when the file is run directly, not when imported
- [ ] To prevent the file from being imported
- [ ] To make the file execute faster
- [ ] To hide code from other modules

The `if __name__ == "__main__":` idiom allows a Python file to act as both a reusable module and a standalone program. Code inside this block only runs when the file is executed directly, not when it's imported.
:::

## Relevant links

- [Functions](/cheatsheet/functions)
- [Packaging](/cheatsheet/packaging)
- [Python projects with Poetry and VSCode. Part 1](/blog/python-projects-with-poetry-and-vscode-part-1)
- [import()](/builtin/import)

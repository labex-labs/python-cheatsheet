---
title: 'Fonction intégrée complex() de Python - Aide-mémoire Python'
description: "Retourne un nombre complexe de valeur réel + imag*1j ou convertit une chaîne ou un nombre en nombre complexe. [...] Chaque argument peut être de n'importe quel type numérique (y compris complexe). Si imag est omis, il est par défaut à zéro et le constructeur sert de conversion numérique comme int et float. Si les deux arguments sont omis, retourne 0j."
---

# Fonction intégrée Python complex()

> **Tiré de la [documentation Python 3](https://docs.python.org/3/library/functions.html#complex)**
>
> Retourne un nombre complexe de valeur real + imag*1j ou convertit une chaîne ou un nombre en un nombre complexe. [...] Chaque argument peut être de n'importe quel type numérique (y compris complexe). Si imag est omis, il prend la valeur par défaut de zéro et le constructeur sert de conversion numérique comme [`int()`](/builtin/int) et [`float()`](/builtin/float). Si les deux arguments sont omis, retourne 0j.

## Introduction

La fonction `complex()` crée un nombre complexe. Elle peut prendre une partie réelle et une partie imaginaire comme arguments. Si un seul argument est fourni, il est considéré comme la partie réelle et la partie imaginaire est zéro.

## Examples

```python
# Create a complex number with real and imaginary parts
print(complex(3, 4))

# Create a complex number with only a real part
print(complex(5))

# Create a complex number from a string
print(complex("2+3j"))
```

```output
(3+4j)
(5+0j)
(2+3j)
```

## Relevant links

- [Blog : Types de données Python](/blog/python-data-types)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [abs()](/builtin/abs)
- [pow()](/builtin/pow)

---
title: 'Встроенная функция Python complex() - Шпаргалка по Python'
description: 'Возвращает комплексное число со значением real + imag*1j или преобразует строку или число в комплексное число. [...] Каждый аргумент может быть любым числовым типом (включая комплексные). Если imag опущено, по умолчанию оно равно нулю, и конструктор служит для числового преобразования, как int и float. Если оба аргумента опущены, возвращается 0j.'
---

# Встроенная функция Python complex()

> **Из [документации Python 3](https://docs.python.org/3/library/functions.html#complex)**
>
> Возвращает комплексное число со значением real + imag*1j или преобразует строку или число в комплексное число. [...] Каждый аргумент может быть любого числового типа (включая комплексные числа). Если imag опущен, он по умолчанию равен нулю, и конструктор служит для числового преобразования, как [`int()`](/builtin/int) и [`float()`](/builtin/float). Если оба аргумента опущены, возвращается 0j.

## Introduction

Функция `complex()` создает комплексное число. Она может принимать в качестве аргументов действительную и мнимую части. Если предоставлен только один аргумент, он считается действительной частью, а мнимая часть равна нулю.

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

- [Blog: Python Data Types](/blog/python-data-types)
- [int()](/builtin/int)
- [float()](/builtin/float)
- [abs()](/builtin/abs)
- [pow()](/builtin/pow)

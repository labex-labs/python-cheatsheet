---
title: 'Fonctions intégrées Python - Aide-mémoire Python'
description: "L'interpréteur Python dispose de fonctions et de types intégrés toujours disponibles."
labUrl: 'https://labex.io/fr/labs/python-python-built-in-functions-633648?course=python-cheatsheet'
---

# Fonctions Intégrées de Python

L'interpréteur Python dispose d'un certain nombre de fonctions et de types intégrés qui sont toujours disponibles.

## Fonctions Intégrées de Python

| Fonction                                                             | Description                                                                         |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [abs()](/builtin/abs)                   | Retourne la valeur absolue d'un nombre.                                             |
| [aiter()](/builtin/aiter)               | Retourne un itérateur asynchrone pour un itérable asynchrone.                       |
| [all()](/builtin/all)                   | Retourne True si tous les éléments de l'itérable sont vrais.                        |
| [any()](/builtin/any)                   | Retourne True si n'importe quel élément de l'itérable est vrai.                     |
| [ascii()](/builtin/ascii)               | Retourne une chaîne avec une représentation imprimable d'un objet.                  |
| [bin()](/builtin/bin)                   | Convertit un nombre entier en une chaîne binaire.                                   |
| [bool()](/builtin/bool)                 | Retourne une valeur booléenne.                                                      |
| [breakpoint()](/builtin/breakpoint)     | Vous fait entrer dans le débogueur au point d'appel.                                |
| [bytearray()](/builtin/bytearray)       | Retourne un nouveau tableau d'octets.                                               |
| [bytes()](/builtin/bytes)               | Retourne un nouvel objet « bytes ».                                                 |
| [callable()](/builtin/callable)         | Retourne True si l'argument objet est appelable, False sinon.                       |
| [chr()](/builtin/chr)                   | Retourne la chaîne représentant un caractère.                                       |
| [classmethod()](/builtin/classmethod)   | Transforme une méthode en méthode de classe.                                        |
| [compile()](/builtin/compile)           | Compile la source en un objet code ou AST.                                          |
| [complex()](/builtin/complex)           | Retourne un nombre complexe avec la valeur real + imag\*1j.                         |
| [delattr()](/builtin/delattr)           | Supprime l'attribut nommé, à condition que l'objet le permette.                     |
| [dict()](/builtin/dict)                 | Crée un nouveau dictionnaire.                                                       |
| [dir()](/builtin/dir)                   | Retourne la liste des noms dans la portée locale actuelle.                          |
| [divmod()](/builtin/divmod)             | Retourne une paire de nombres constituée de leur quotient et de leur reste.         |
| [enumerate()](/builtin/enumerate)       | Retourne un objet enumerate.                                                        |
| [eval()](/builtin/eval)                 | Évalue et exécute une expression.                                                   |
| [exec()](/builtin/exec)                 | Cette fonction prend en charge l'exécution dynamique de code Python.                |
| [filter()](/builtin/filter)             | Construit un itérateur à partir d'un itérable et retourne les éléments vrais.       |
| [float()](/builtin/float)               | Retourne un nombre à virgule flottante à partir d'un nombre ou d'une chaîne.        |
| [format()](/builtin/format)             | Convertit une valeur en une représentation « formatée ».                            |
| [frozenset()](/builtin/frozenset)       | Retourne un nouvel objet frozenset.                                                 |
| [getattr()](/builtin/getattr)           | Retourne la valeur de l'attribut nommé de l'objet.                                  |
| [globals()](/builtin/globals)           | Retourne le dictionnaire implémentant l'espace de noms du module actuel.            |
| [hasattr()](/builtin/hasattr)           | Retourne True si l'objet possède l'attribut nommé.                                  |
| [hash()](/builtin/hash)                 | Retourne la valeur de hachage de l'objet.                                           |
| [help()](/builtin/help)                 | Déclenche le système d'aide intégré.                                                |
| [hex()](/builtin/hex)                   | Convertit un nombre entier en une chaîne hexadécimale en minuscules.                |
| [id()](/builtin/id)                     | Retourne « l'identité » d'un objet.                                                 |
| [input()](/builtin/input)               | Cette fonction prend une entrée et la convertit en une chaîne.                      |
| [int()](/builtin/int)                   | Retourne un objet entier construit à partir d'un nombre ou d'une chaîne.            |
| [isinstance()](/builtin/isinstance)     | Retourne True si l'argument objet est une instance d'un objet.                      |
| [issubclass()](/builtin/issubclass)     | Retourne True si classe est une sous-classe de classinfo.                           |
| [iter()](/builtin/iter)                 | Retourne un objet itérateur.                                                        |
| [len()](/builtin/len)                   | Retourne la longueur (le nombre d'éléments) d'un objet.                             |
| [list()](/builtin/list)                 | Plutôt qu'une fonction, list est un type de séquence mutable.                       |
| [locals()](/builtin/locals)             | Met à jour et retourne un dictionnaire avec la table des symboles locale actuelle.  |
| [map()](/builtin/map)                   | Retourne un itérateur qui applique une fonction à chaque élément de l'itérable.     |
| [max()](/builtin/max)                   | Retourne l'élément le plus grand dans un itérable.                                  |
| [min()](/builtin/min)                   | Retourne l'élément le plus petit dans un itérable.                                  |
| [next()](/builtin/next)                 | Récupère l'élément suivant de l'itérateur.                                          |
| [object()](/builtin/object)             | Retourne un nouvel objet sans caractéristiques.                                     |
| [oct()](/builtin/oct)                   | Convertit un nombre entier en une chaîne octale.                                    |
| [open()](/builtin/open)                 | Ouvre un fichier et retourne un objet fichier correspondant.                        |
| [ord()](/builtin/ord)                   | Retourne un entier représentant le point de code Unicode d'un caractère.            |
| [pow()](/builtin/pow)                   | Retourne base à la puissance exp.                                                   |
| [print()](/builtin/print)               | Imprime des objets sur le flux de fichier texte.                                    |
| [property()](/builtin/property)         | Retourne un attribut de propriété.                                                  |
| [repr()](/builtin/repr)                 | Retourne une chaîne contenant une représentation imprimable d'un objet.             |
| [reversed()](/builtin/reversed)         | Retourne un itérateur inversé.                                                      |
| [round()](/builtin/round)               | Retourne le nombre arrondi à la précision ndigits après le point décimal.           |
| [set()](/builtin/set)                   | Retourne un nouvel objet set.                                                       |
| [setattr()](/builtin/setattr)           | C'est le pendant de getattr().                                                      |
| [slice()](/builtin/slice)               | Retourne un objet tranché représentant un ensemble d'indices.                       |
| [sorted()](/builtin/sorted)             | Retourne une nouvelle liste triée à partir des éléments de l'itérable.              |
| [staticmethod()](/builtin/staticmethod) | Transforme une méthode en méthode statique.                                         |
| [str()](/builtin/str)                   | Retourne une version str de l'objet.                                                |
| [sum()](/builtin/sum)                   | Additionne start et les éléments d'un itérable.                                     |
| [super()](/builtin/super)               | Retourne un objet proxy qui délègue les appels de méthode à un parent ou un voisin. |
| [tuple()](/builtin/tuple)               | Plutôt qu'une fonction, est en fait un type de séquence immuable.                   |
| [type()](/builtin/type)                 | Retourne le type d'un objet.                                                        |
| [vars()](/builtin/vars)                 | Retourne l'attribut dict pour tout autre objet ayant un attribut dict.              |
| [zip()](/builtin/zip)                   | Itère sur plusieurs itérables en parallèle.                                         |
| [**import**()](/builtin/import)         | Cette fonction est invoquée par l'instruction import.                               |

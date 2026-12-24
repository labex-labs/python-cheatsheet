---
title: Reading and writing files - Python Cheat Sheet
description: "Open text files in Python with a with statement. Read lines, write new content and append data while closing the file automatically."
labUrl: https://labex.io/labs/python-python-reading-and-writing-files-633663?course=python-cheatsheet
---

# Reading and Writing Files

For a more in-depth look at file and directory path manipulation, see the [File and directory Paths](/cheatsheet/file-directory-path) page.

## The file Reading/Writing process

To read/write to a file in Python, you will want to use the `with`
statement, which will close the file for you after you are done, managing the available resources for you.

## Opening and reading files

The `open` function opens a file and return a corresponding file object.

```python
# Read file using 'with' statement: automatically closes file when done
with open('/home/labex/project/hi.txt') as hello_file:
    hello_content = hello_file.read()  # Read entire file content

hello_content
```

```output
'Hello World!'
```

:::quiz cheatsheet-reading-and-writing-files-1
What is the main advantage of using the `with` statement when opening files?

- [x] The file is automatically closed when done, even if an error occurs
- [ ] Files open faster
- [ ] Files can be opened in read and write mode simultaneously
- [ ] Files are automatically compressed

The `with` statement ensures the file is automatically closed when the block exits, even if an exception occurs. This helps manage resources properly.
:::

Alternatively, you can use the _readlines()_ method to get a list of string values from the file, one string for each line of text:

```python
# readlines() method: returns list of strings, one per line
with open('sonnet29.txt') as sonnet_file:
    sonnet_file.readlines()  # Returns list with each line as a string
```

```output
['When, in disgrace with fortune and men's eyes,\n',
 ' I all alone beweep my  outcast state,\n',
 "And trouble deaf heaven with my bootless cries,\n",
 "And look upon myself and curse my fate,']
```

You can also iterate through the file line by line:

```python
# Iterate through file line by line (memory efficient for large files)
with open('sonnet29.txt') as sonnet_file:
    for line in sonnet_file:  # File object is iterable
        print(line, end='')  # Print without extra newline
```

```output
When, in disgrace with fortune and men's eyes,
I all alone beweep my outcast state,
And trouble deaf heaven with my bootless cries,
And look upon myself and curse my fate,
```

## Writing to files

```python
# Write to file: 'w' mode overwrites existing file
with open('bacon.txt', 'w') as bacon_file:  # 'w' = write mode
    bacon_file.write('Hello world!\n')  # Returns number of characters written
```

```output
13
```

```python
# Append to file: 'a' mode appends to existing file
with open('bacon.txt', 'a') as bacon_file:  # 'a' = append mode
    bacon_file.write('Bacon is not a vegetable.')
```

```output
25
```

```python
with open('bacon.txt') as bacon_file:
    content = bacon_file.read()

print(content)
```

```output
Hello world!
Bacon is not a vegetable.
```

:::quiz cheatsheet-reading-and-writing-files-2
What is the difference between opening a file with mode `'w'` and mode `'a'`?

- [ ] `'w'` is for reading, `'a'` is for writing
- [x] `'w'` overwrites the file, `'a'` appends to the file
- [ ] `'w'` is for Windows, `'a'` is for Apple
- [ ] There is no difference

Mode `'w'` opens the file for writing and overwrites any existing content. Mode `'a'` opens the file for appending, adding new content to the end of the file.
:::

## Relevant links

- [File and directory Paths](/cheatsheet/file-directory-path)
- [JSON and YAML](/cheatsheet/json-yaml)
- [10 Essential File System Operations Every Developer Should Know](/blog/python-pathlib-essentials)
- [open()](/builtin/open)
- [print()](/builtin/print)

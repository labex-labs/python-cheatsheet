// Each snippet is self-contained in a Python 3 shell.
export const examples = [
  {
    id: 'numbers', symbol: '123', topic: 'basics',
    rows: [['7 / 2', '3.5'], ['7 // 2', '3'], ['7 % 2', '1'], ['2 ** 8', '256']],
  },
  {
    id: 'strings', symbol: 'Aa', topic: 'manipulating-strings',
    rows: [[`"Python"[:3]`, '"Pyt"'], [`"Hi".lower()`, '"hi"'], [`"a,b".split(",")`, '["a", "b"]'], [`f"{3.14159:.2f}"`, '"3.14"']],
  },
  {
    id: 'lists', symbol: '[ ]', topic: 'lists-and-tuples',
    rows: [['[3, 1, 2][-1]', '2'], ['[1, 2, 3][::-1]', '[3, 2, 1]'], ['sorted([2, 1])', '[1, 2]'], ['list(range(3))', '[0, 1, 2]']],
  },
  {
    id: 'dictionaries', symbol: '{ }', topic: 'dictionaries',
    rows: [['dict(a=1)', '{"a": 1}'], ['{"a": 2}["a"]', '2'], ['{}.get("a", 0)', '0'], ['"x" in {"x": 1}', 'True']],
  },
  {
    id: 'sets', symbol: '∪', topic: 'sets',
    rows: [['len({1, 1, 2})', '2'], ['{1, 2} & {2, 3}', '{2}'], ['{1, 2} - {1}', '{2}'], ['{1} <= {1, 2}', 'True']],
  },
  {
    id: 'control-flow', symbol: 'if', topic: 'control-flow',
    rows: [['"yes" if 2 > 1 else "no"', '"yes"'], ['all([1, 0])', 'False'], ['any([1, 0])', 'True'], ['for i in range(2): print(i, end="")', '01']],
  },
  {
    id: 'functions', symbol: 'ƒ', topic: 'functions',
    rows: [['def add(a, b=1): return a + b\nadd(4)', '5'], ['(lambda x: x * 2)(3)', '6'], ['max([-5, 2], key=abs)', '-5'], ['sum([1, 2, 3])', '6']],
  },
  {
    id: 'comprehensions', symbol: 'for', topic: 'comprehensions',
    rows: [['[i*i for i in range(3)]', '[0, 1, 4]'], ['[i for i in [0, 1] if i]', '[1]'], ['{i: i+1 for i in [1]}', '{1: 2}'], ['sum(i for i in range(4))', '6']],
  },
  {
    id: 'paths', symbol: './', topic: 'file-directory-path',
    rows: [['from pathlib import Path\nPath("app.py").stem', '"app"'], ['"a.txt".rsplit(".", 1)[1]', '"txt"'], ['from pathlib import Path\nPath("src/app.py").name', '"app.py"'], ['from pathlib import Path\nPath("a.tar.gz").suffix', '".gz"']],
  },
]

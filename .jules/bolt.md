## 2026-06-24 - [FlatList Regex Optimization]
**Learning:** ReDoS vulnerabilities and O(N) performance issues in React components are often caused by continuously recompiling Regexes and executing string replacements inside `.filter` loops.
**Action:** Always pre-compile RegExp objects and pre-compute lowercased strings outside of `.filter` loops. Always properly escape user input strings before passing them to the `RegExp` constructor.

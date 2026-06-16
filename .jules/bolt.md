
## 2024-05-18 - [Regex Filtering Performance]
**Learning:** Performing multiple `.toLowerCase()` string transformations and re-compiling regular expressions inside a `.filter` array loop causes O(N) performance degradation, especially for long lists like cities. JavaScript's `RegExp` with Turkish-aware logic (e.g. `[iıİI]`) needs the user query to be properly escaped *before* the custom character replacement.
**Action:** When filtering lists using complex text matching, strictly pre-compile the `RegExp` object completely outside the array iteration method. Always properly escape regex special characters from user input strings before running manual search logic.

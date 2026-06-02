## 2026-06-02 - O(N) string transformation inside filter loop in React Native FlatList

**Learning:** When filtering a React Native FlatList, transforming user input strings (especially with regular expressions like Turkish character replacements) inside the `.filter` loop causes a significant performance overhead that scales O(N) with the list size. The generated regex `query` was also not even being used because it wasn't escaped and was overridden.

**Action:** Always pre-compile regular expressions and apply input escaping *before* entering the `.filter` loop. Additionally, when using FlatList, ensure `renderItem`, `ItemSeparatorComponent`, and `keyExtractor` are properly memoized or hoisted to prevent unnecessary re-renders during text input changes.

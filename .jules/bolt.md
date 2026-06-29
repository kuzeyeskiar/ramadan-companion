## 2024-06-29 - [FlatList performance and regex pre-compilation]
**Learning:** Re-renders of items in large FlatLists are expensive and standard regex searches recreated per-item in .filter cause O(N) regex compilations.
**Action:** Use useCallback to memoize renderItem/ItemSeparatorComponent props, hoist keyExtractor out of component scopes, and pre-compile RegExp queries outside filtering loops. Escape inputs before matching complex char replacements (like Turkish İ) rather than string  on the list item.
## 2024-06-29 - [FlatList performance and regex pre-compilation]
**Learning:** Re-renders of items in large FlatLists are expensive and standard regex searches recreated per-item in .filter cause O(N) regex compilations.
**Action:** Use useCallback to memoize renderItem/ItemSeparatorComponent props, hoist keyExtractor out of component scopes, and pre-compile RegExp queries outside filtering loops. Escape inputs before matching complex char replacements (like Turkish İ) rather than string .toLowerCase() on the list item.

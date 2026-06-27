## 2026-06-27 - [FlatList & Regex Search Optimization]
**Learning:** JavaScript's Unicode handling of 'İ' with `toLowerCase()` injects combining dot characters that break RegExp. Continuous recompilation of RegExp in a `.filter` loop causes O(N) overhead. Inline FlatList props cause unnecessary re-renders.
**Action:** Always pre-compile RegExp outside loops, avoid `toLowerCase()` before Turkish Regex replacements, escape user input first, and memoize all functional FlatList props (`renderItem`, `ItemSeparatorComponent`) while hoisting `keyExtractor`.

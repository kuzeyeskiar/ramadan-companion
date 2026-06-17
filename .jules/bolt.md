## 2026-06-17 - FlatList and Regex Optimization
**Learning:** Memoizing FlatList functional props and pre-compiling Regex objects outside filter loops prevents O(N) performance overhead.
**Action:** Always wrap FlatList renderItem in useCallback, hoist keyExtractor, and pre-compile regular expressions.

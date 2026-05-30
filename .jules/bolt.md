## 2026-05-30 - [FlatList Optimizations]
**Learning:** Found an opportunity to optimize FlatList rendering by wrapping functions with useCallback and hoisting static functions like keyExtractor outside of components, which avoids generating new function references every render and triggering unnecessary re-renders.
**Action:** Always memoize render functions and hoist pure functions/key extractors for long lists.

## 2026-06-19 - FlatList and Regex Optimization
**Learning:** Continuous string transformations inside a filter loop causes O(N) performance overhead. Additionally, passing inline functions to FlatList props like renderItem triggers unnecessary re-renders of the entire list.
**Action:** Always pre-compile RegExp objects outside of loops. Memoize FlatList functional props using useCallback with exact dependencies and hoist static functions outside the component.

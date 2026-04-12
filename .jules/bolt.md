## 2023-11-20 - [FlatList Optimization]
**Learning:** Optimizing React Native FlatList components requires hoisting stable functions (like keyExtractor and ItemSeparatorComponent) outside the component to guarantee stable references and avoid hook overhead. Functional props (like renderItem and its dependent internal functions) must be carefully memoized with useCallback.
**Action:** Always inspect FlatList usages in React Native for inline functions that cause unnecessary re-renders. Prefer static extraction for pure functions and components, and useCallback/useMemo for state-dependent ones.

## 2026-03-26 - [FlatList Rendering Optimizations]
**Learning:** In React Native, inline functions for `renderItem`, `keyExtractor`, and `ItemSeparatorComponent` cause unnecessary re-renders in `FlatList` components when the parent state updates.
**Action:** Always memoize these functional props using `useCallback` and correctly define dependency arrays to prevent performance bottlenecks.

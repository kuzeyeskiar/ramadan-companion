## 2024-03-13 - [FlatList useCallback Optimization]
**Learning:** In React Native, passing unmemoized inline functions (like `renderItem`, `keyExtractor`, and `ItemSeparatorComponent`) to `FlatList` causes significant re-render cycles across all list items. Using `useCallback` effectively solves this performance bottleneck.
**Action:** Always wrap functional props passed to `FlatList` with `useCallback` with correct dependency arrays to prevent unnecessary list re-renders.

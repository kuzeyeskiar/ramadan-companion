## 2024-05-18 - FlatList Performance Optimization
**Learning:** In React Native `FlatList` components, passing inline functions or unmemoized functions to props like `renderItem` and `ItemSeparatorComponent` can trigger full list re-renders whenever the parent component updates (e.g. when typing a search query).
**Action:** Always memoize functional props passed to `FlatList` using `useCallback` (ensuring correct dependencies) and hoist static functions like `keyExtractor` outside the component to prevent unnecessary re-renders.

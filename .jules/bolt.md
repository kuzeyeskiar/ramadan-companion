## 2024-05-24 - [FlatList Optimization]
**Learning:** React Native `FlatList` components suffer from unnecessary re-renders when functional props like `renderItem`, `keyExtractor`, and `ItemSeparatorComponent` are defined inline. This causes hook overhead and degrades performance.
**Action:** Always memoize functional props like `renderItem` using `useCallback`, ensuring inner dependency functions are also memoized. Hoist static functions like `keyExtractor` and `ItemSeparatorComponent` completely outside the component to guarantee stable references.

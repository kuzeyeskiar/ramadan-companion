## 2024-05-20 - FlatList Memoization
**Learning:** FlatList components in React Native can suffer from unnecessary re-renders if functional props like `renderItem` are not memoized and if static props like `keyExtractor` and `ItemSeparatorComponent` are not hoisted outside the component.
**Action:** Always memoize functional props using `useCallback` and hoist static functions completely outside the component when optimizing `FlatList`.

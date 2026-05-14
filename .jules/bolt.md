## 2024-05-24 - FlatList Memoization
**Learning:** React Native `FlatList` components need carefully memoized functional props to prevent unnecessary re-renders when local state changes (e.g. `selectedCity` or `searchQuery`).
**Action:** When working with `FlatList`, ensure `renderItem`, `ItemSeparatorComponent`, and `ListEmptyComponent` are memoized with `useCallback` or static, and hoist static properties like `keyExtractor` to avoid recalculating them on each render.

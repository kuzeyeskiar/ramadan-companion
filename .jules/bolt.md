## 2024-06-11 - FlatList Optimization
**Learning:** Found that the React Native `FlatList` in `CityPicker` suffered from performance degradation during searching due to inline functional props causing full re-renders of the list.
**Action:** Always memoize functional props (`renderItem`, `ItemSeparatorComponent`, `ListEmptyComponent`) using `useCallback` and hoist static functions (`keyExtractor`) outside the component to ensure stable references across state updates.

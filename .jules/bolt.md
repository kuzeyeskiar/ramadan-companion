
## 2024-05-20 - React Native FlatList Memoization
**Learning:** Re-creating `renderItem`, `keyExtractor`, and `ItemSeparatorComponent` functions on every render of a `FlatList` can cause significant performance issues due to unnecessary re-renders of the list items.
**Action:** Always hoist static functions like `keyExtractor` and `ItemSeparatorComponent` outside of the component. Memoize the `renderItem` function and its internal dependencies (like `handleSelect`) using `useCallback` to ensure stable references across renders.

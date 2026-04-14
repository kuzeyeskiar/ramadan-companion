## 2026-04-14 - [FlatList Prop Memoization]
**Learning:** In React Native lists containing multiple interactive elements, passing unmemoized inline functions to `renderItem` causes all list items to re-render when the parent component re-renders (e.g., during text input changes or focus shifts).
**Action:** Always wrap `renderItem`, `ListEmptyComponent`, and inner dependencies like `handleSelect` in `useCallback`. Hoist static props like `keyExtractor` and `ItemSeparatorComponent` entirely out of the component scope.

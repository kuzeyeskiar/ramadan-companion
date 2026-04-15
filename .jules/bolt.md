## 2024-04-15 - React Native FlatList Performance Pattern
**Learning:** In React Native Expo projects, inline functions passed to `FlatList` props (`renderItem`, `keyExtractor`, `ItemSeparatorComponent`) create new references on every render, causing severe re-render waterfalls for all visible items during state changes (like typing in a search input).
**Action:** Always memoize `renderItem` with `useCallback` (along with any inner functions like event handlers) and hoist static functions like `keyExtractor` completely outside the component scope to guarantee stable references.

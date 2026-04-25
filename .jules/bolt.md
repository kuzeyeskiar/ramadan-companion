## 2024-05-24 - FlatList render memoization
**Learning:** React Native `FlatList` performance can be degraded by inline functions passed as props, causing re-renders when orthogonal state (like search text changes) updates.
**Action:** Use `useCallback` for `renderItem` and event handlers. Hoist static functions (`keyExtractor`, `ItemSeparatorComponent`) completely outside the component to guarantee stable references and avoid hook overhead.

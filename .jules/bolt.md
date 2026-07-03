## 2024-05-24 - [FlatList performance and memory]
**Learning:** React Native's `FlatList` suffers from performance degradation and unnecessary re-renders when functional props (like `renderItem`, `ItemSeparatorComponent`, `keyExtractor`) are defined inline or without memoization.
**Action:** Always wrap `renderItem` with `useCallback`. Move static components/functions completely outside the component if they do not depend on scope.

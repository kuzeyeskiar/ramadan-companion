## 2026-04-09 - React Native FlatList Optimization
**Learning:** Common performance issues in React Native are often tied to anonymous functions and inline components causing unnecessary re-renders in list components.
**Action:** When implementing or optimizing `FlatList`, ensure `keyExtractor` and `ItemSeparatorComponent` are hoisted outside the component, and use `useCallback` for `renderItem` and related event handlers.

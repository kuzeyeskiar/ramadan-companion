## 2024-04-10 - React Native FlatList Memoization
**Learning:** React Native `FlatList` performance can degrade if properties like `renderItem`, `keyExtractor`, and `ItemSeparatorComponent` are redefined on every render, causing unneeded object allocations and potentially triggering child re-renders.
**Action:** Extract static functions like `keyExtractor` and `ItemSeparatorComponent` completely outside the component function so their references remain stable across re-renders. Wrap `renderItem` and dependent event handlers in `useCallback` hook.

## 2026-04-20 - [Unmemoized FlatList Callbacks]
**Learning:** Unmemoized `renderItem` and inline `keyExtractor`/`ItemSeparatorComponent` in React Native `FlatList` cause significant re-render overhead during list scrolling. The hook and callback overhead adds up when these functions are redefined on every render.
**Action:** Always wrap `renderItem` (and its internal event handlers) in `useCallback`, and hoist completely static components and functions like `keyExtractor` and `ItemSeparatorComponent` outside the component body.

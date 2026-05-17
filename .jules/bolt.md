
## 2026-05-17 - [FlatList Performance Optimization]
**Learning:** When passing functional props like `renderItem` to a `FlatList`, they will cause every item to re-render when the parent component state changes if they aren't memoized. If an `ItemSeparatorComponent` relies on scoped variables like `styles`, it must be wrapped in `useCallback` rather than hoisted entirely to avoid reference errors.
**Action:** Always memoize `renderItem` and `ItemSeparatorComponent` with `useCallback`, wrap intermediate handler functions (like `handleSelect`) in `useCallback`, and hoist completely static functions like `keyExtractor` outside the component to prevent unnecessary React Native list re-renders.

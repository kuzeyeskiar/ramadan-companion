
## 2025-02-13 - [FlatList Optimization Deep Dive]
**Learning:** While `useCallback` is standard for `FlatList` props like `renderItem`, wrapping them is useless if their dependencies (like an inline `handleSelect` function) are not ALSO properly memoized. Additionally, hoisting static functions (`keyExtractor`, `ItemSeparatorComponent`) completely outside the component is superior to `useCallback` because it guarantees stable references while avoiding React hook overhead entirely.
**Action:** When optimizing `renderItem` with `useCallback`, verify all inner functions are also memoized. For static props that don't depend on component scope, always hoist them outside the component rather than using `useCallback`.

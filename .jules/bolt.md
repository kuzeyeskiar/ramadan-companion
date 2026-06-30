## 2026-06-30 - [Optimize CityPicker FlatList and Search]
**Learning:** Inline functional props in React Native FlatLists trigger unnecessary re-renders, and filtering lists with uncompiled RegExp or continuous string transformations causes O(N) performance overhead.
**Action:** Always pre-compile RegExp objects outside of loops, hoist static functions like keyExtractor, and memoize functional props like renderItem and ItemSeparatorComponent with useCallback.

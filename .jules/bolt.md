## 2026-06-18 - [FlatList & RegExp Optimization]
**Learning:** In React Native FlatList, optimizing list rendering requires memoizing props like renderItem and hoisting static functions like keyExtractor. For RegExp filtering, compiling the RegExp outside the loop and avoiding repeated .toLowerCase() on raw strings prevents Unicode issues and O(N) performance overhead.
**Action:** Always pre-compile RegExp objects and carefully apply useCallback to dynamic FlatList props.

## 2026-07-07 - Pre-compiling RegExp for Array Filtering
**Learning:** In React Native, filtering large lists (like 80+ cities) using `.toLowerCase()` inside the `.filter` callback continuously creates new strings and causes O(N) string transformation overhead. Additionally, unmemoized render functions in FlatLists cause unnecessary complete list re-renders when typing in a search box.
**Action:** Always pre-compile a RegExp object outside the loop and use `.test()` to avoid O(N) overhead, and ensure render functions are memoized with `useCallback`.

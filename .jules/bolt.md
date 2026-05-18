## 2024-05-24 - FlatList Optimization Dependencies
**Learning:** When passing locally scoped components like ItemSeparatorComponent derived from locally scoped objects like `styles` to FlatList in React Native, it's safer to memoize them using `useCallback` inside the component instead of hoisting to the file level to avoid scoping reference errors.
**Action:** Use inline `useCallback` for static component dependencies instead of always hoisting to the top level.

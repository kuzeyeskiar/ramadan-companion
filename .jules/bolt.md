## 2024-05-24 - [FlatList Rendering Optimization]
**Learning:** In React Native Expo projects, it's crucial to memoize components and functional props of long lists to prevent unnecessary re-rendering across children on state updates. Wait to run `npx tsc` until `@types/react` and `@types/react-native` are temporarily installed.
**Action:** Always extract and memoize `renderItem`, `keyExtractor`, and item separator components for `FlatList` components to reduce overhead across renders.

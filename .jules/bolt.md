## 2024-03-21 - [FlatList Unnecessary Re-renders]
**Learning:** Found an issue where `renderItem` functions inside `CityPicker` and `CitySelectionScreen` are recreated on every render because they're defined as inline or regular functions inside the component without `useCallback`.
**Action:** Use `useCallback` for `renderItem` and `keyExtractor` when working with `FlatList` to avoid creating new function references on each render, which can lead to bad performance on long lists.

## 2024-03-24 - [FlatList Performance Optimization]
**Learning:** Found missing memoization on FlatList props (renderItem, keyExtractor, ItemSeparatorComponent) in both CityPicker.tsx and CitySelectionScreen.tsx, causing unnecessary re-renders when parent state (searchQuery) changes.
**Action:** Always wrap FlatList functional props with useCallback and provide accurate dependency arrays to prevent performance-degrading re-renders.

## 2024-05-11 - [Optimize FlatList Renders]
**Learning:** In CityPicker and CitySelectionScreen, FlatLists re-render all items on every search keystroke due to unmemoized functional props (renderItem, ItemSeparatorComponent, etc.).
**Action:** Memoize all FlatList functional props using useCallback, ensuring dependency arrays include required variables, and hoist static functions like keyExtractor outside components.

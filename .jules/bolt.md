## 2026-04-29 - [FlatList Hook Overhead Avoidance]
**Learning:** For simple React Native list components like CityPicker and CitySelectionScreen, inline functions for keyExtractor and ItemSeparatorComponent cause unnecessary hook overhead and array recreations during renders when users filter the list.
**Action:** Always hoist static pure functions completely outside of the component scope to guarantee a stable reference and eliminate closure allocation during render cycles.

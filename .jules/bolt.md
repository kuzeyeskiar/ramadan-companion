## 2026-05-08 - [FlatList Prop Memoization]
**Learning:** [React Native FlatList components in this codebase (like CityPicker) suffer from unnecessary re-renders when static properties like keyExtractor or ItemSeparatorComponent, or dynamic ones like renderItem and selection handlers, aren't memoized or hoisted correctly.]
**Action:** [Always memoize renderItem with useCallback and hoist keyExtractor and separator components to module scope for any FlatList implementations to prevent expensive layout trashing on re-renders.]

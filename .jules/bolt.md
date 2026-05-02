## 2024-05-02 - React Native FlatList Re-render Bug
**Learning:** React Native `FlatList` components will re-render inner rows entirely if stable `renderItem` props are not used. Also, if inner `keyExtractor` or `ItemSeparatorComponent` values are not static, they break list optimization boundaries.
**Action:** Always hoist simple stable components (like ItemSeparators) and standard static props outside the list definition, and memoize standard methods referencing component props.

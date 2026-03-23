## 2026-03-23 - [FlatList performance optimization]
**Learning:** FlatList functional props like renderItem and ItemSeparatorComponent cause re-renders if defined inline without memoization.
**Action:** Always wrap FlatList render methods with useCallback to ensure reference stability.

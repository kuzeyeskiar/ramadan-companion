## 2025-02-20 - [FlatList Prop Hoisting Scope limitation]
**Learning:** When hoisting FlatList `ItemSeparatorComponent` functions outside a React Component that depend on the `styles` object, you must declare the hoisted component *after* the `styles` object is declared (usually at the bottom of the file).
**Action:** Always check the dependencies of inline functions before hoisting them to ensure they have access to the required context (like `styles`).

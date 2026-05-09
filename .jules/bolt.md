## 2024-05-09 - [FlatList Prop Hoisting Limits]
**Learning:** Hoisting `ItemSeparatorComponent` completely outside a React functional component is not always possible in React Native if it depends on `styles` generated inside the module scope but *after* the component definition (or generated conditionally inside the component).
**Action:** When optimizing `FlatList` with `ItemSeparatorComponent`, verify the scope of its style dependencies. If it cannot be hoisted, wrap it in `useCallback` with an empty dependency array `[]` to achieve the same stable reference optimization.

## 2024-05-09 - [Regex Creation from User Input]
**Learning:** Constructing a `new RegExp(query)` directly from an unescaped string derived from a `TextInput` is a critical crash risk. If a user types `(`, `[`, or `*`, the app will throw a `SyntaxError` and crash.
**Action:** Always escape user input strings using `.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')` before passing them to the `RegExp` constructor, and consider wrapping the regex execution in a `try/catch` with a string `includes` fallback for maximum safety.

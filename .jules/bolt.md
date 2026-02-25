# Bolt's Journal

## 2024-03-10 - [Local State Desync in Custom Hooks]
**Learning:** Custom hooks that manage local state (e.g. `useState` initialized from `AsyncStorage`) create isolated state instances. If multiple components use the same hook, updating data in one component does NOT update the others, leading to UI desync.
**Action:** For shared state, use a singleton pattern, Context API, or a simple subscription system (event emitter) to sync state across hook instances. Avoid duplicating state in local `useState` if it needs to be shared.

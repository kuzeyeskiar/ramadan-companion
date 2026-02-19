## 2026-02-19 - Helper Hooks State Isolation
**Learning:** Custom hooks that manage their own state (e.g., `useSelectedCity`) create independent state instances when called multiple times in the same component tree. This leads to state synchronization bugs where one hook instance updates but others remain stale.
**Action:** Helper hooks (e.g., `useTodayImsakiye`) should be pure and accept state as arguments rather than instantiating their own storage hooks to avoid state synchronization issues.

## 2024-05-23 - Helper Hooks State Duplication
**Learning:** Helper hooks (e.g., `useTodayImsakiye`) should be pure and accept state as arguments rather than instantiating their own storage hooks to avoid state synchronization issues.
**Action:** Design helper hooks to accept state as props.

## 2024-05-22 - [Isolated State in Custom Hooks]
**Learning:** Custom hooks like `useSelectedCity` manage local state (`useState`) and sync with storage independently. This causes stale data and race conditions when the hook is used in multiple components or other hooks (e.g., `useTodayImsakiye`). It also triggers duplicate Async Storage reads.
**Action:** Refactor dependent hooks to accept state as arguments (Dependency Injection) or use a shared state manager (Context/Zustand) to ensure a single source of truth and minimize I/O.

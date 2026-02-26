## 2024-05-22 - AsyncStorage Hooks & Flicker
**Learning:** React hooks that read `AsyncStorage` on every mount cause redundant I/O and potential UI flicker (loading states) when multiple components use the same data source.
**Action:** Implement a simple in-memory cache with a subscription pattern (Observer) for shared storage. This allows synchronous initial reads (after first load) and automatic updates across components without triggering loading states.

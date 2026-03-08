## 2024-05-24 - [Cache check-in storage to prevent redundant I/O]
**Learning:** Multiple components calling AsyncStorage hooks simultaneously during app launch forces multiple asynchronous I/O and JSON.parse operations for the same data (specifically `getCheckIn` being called by `useCheckIn`, `useStreakStats`, and `useGroups`).
**Action:** Implemented a singleton-style in-memory cache utilizing `initPromise` to coalesce concurrent reads at startup. Ensure we return a shallow copy of the cache to avoid downstream shared mutable state issues.

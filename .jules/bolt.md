## 2025-02-28 - Avoid AsyncStorage reads on every hook initialization
**Learning:** `getCheckIn` was calling `getAllCheckIns` which was doing an `AsyncStorage.getItem` every time. Since multiple hooks or components might call it, this results in significant unnecessary native bridge serialization overhead, especially since the hook calls happen frequently.
**Action:** Implement a simple in-memory cache at the storage layer (`checkInStorage.ts`) so subsequent read calls hit memory immediately, using a singleton promise during the initial load to deduplicate concurrent cache misses.

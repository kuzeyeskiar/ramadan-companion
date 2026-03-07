## 2026-03-07 - In-memory Caching for React Native AsyncStorage
**Learning:** `AsyncStorage` reads in React Native must cross the JS-to-Native bridge. Multiple components (like `GunScreen`, `AyarlarScreen`) calling hooks that read from `AsyncStorage` simultaneously on mount can create redundant bridge traffic and sluggish rendering, causing noticeable startup delays.
**Action:** Always implement an in-memory cache and `initPromise` for frequently accessed `AsyncStorage` keys (like `getSelectedCity` or user settings) to prevent concurrent native bridge calls across multiple component mounts.

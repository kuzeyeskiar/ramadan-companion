
## 2024-03-05 - Global Cache for `useSelectedCity`
**Learning:** React hooks managing their own instance of asynchronous state like `AsyncStorage` can lead to redundant storage reads when the hook is used across multiple components in a React Native application. This is because every mount triggers a new bridge crossing, which is slow.
**Action:** When creating utility hooks that read from asynchronous local storage, consider using a module-level global cache combined with a publish-subscribe pattern (e.g., an `initPromise` and a `listeners` Set) to resolve the read operation once and synchronize the state across all components.

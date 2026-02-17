## 2025-02-18 - [Redundant Hook Instantiation & State Sync]
**Learning:** Custom hooks managing local state (e.g. `useSelectedCity`) create independent state instances when called multiple times in the same component tree. This leads to state synchronization bugs where one hook updates but the other doesn't reflect the change immediately.
**Action:** When a hook's data is needed by another hook, pass the data as an argument (prop drilling for hooks) instead of instantiating the data-fetching hook again inside the consumer hook. Make "helper" hooks pure and dependent on arguments.

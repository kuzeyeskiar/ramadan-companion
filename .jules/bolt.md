## 2026-07-04 - RegExp String Transformations and Turkish Characters
**Learning:** Calling .toLowerCase() on Turkish characters like 'İ' can inject combining dot characters that break RegExp patterns. Furthermore, continuous string transformations (e.g., .toLowerCase()) inside a .filter loop incur O(N) overhead.
**Action:** Pre-compile RegExp objects outside loops for filtering and avoid applying .toLowerCase() before handling Turkish RegExp character groups. Always escape user input before applying Regex groups.

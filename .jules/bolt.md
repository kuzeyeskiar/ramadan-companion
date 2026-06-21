## 2026-06-21 - Pre-compiled RegExp for List Filtering
**Learning:** Filtering lists with inline string transformations like `.toLowerCase()` causes O(N) overhead. Additionally, applying `.toLowerCase()` before Turkish-aware RegExp generation injects combining dot characters that break the regex.
**Action:** Pre-compile RegExp outside the filter loop to avoid O(N) overhead, and always escape user input before applying Turkish character replacements inside the replace callback.

## 2024-05-24 - Pre-compiled RegExp String Bug
**Learning:** In Javascript, calling `.toLowerCase()` on the Turkish character 'İ' creates a combining dot sequence that breaks RegExp parsing.
**Action:** Always escape strings and apply Turkish character replacements (`[iıİI]`) *before* lowercasing or pre-compiling regular expressions when doing Turkish-aware search implementations.

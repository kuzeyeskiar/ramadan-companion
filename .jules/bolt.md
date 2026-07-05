## 2024-05-24 - Unused Turkish Search Query & FlatList Optimization
**Learning:** Found that a Turkish-aware search query string was constructed but never used, falling back to an unoptimized O(N) double-toLowerCase includes check. Also FlatList was missing standard memoization.
**Action:** Pre-compile RegExp for search filtering and memoize FlatList props.

## 2024-05-18 - [Fix Turkish Search & RegExp compilation in filter loops]
**Learning:** RegExp test with string replacements for Turkish search was creating O(N) performance overhead by continuously recompiling inside `.filter` and failing on 'İ' characters due to Unicode lowercase side-effects.
**Action:** Always pre-compile RegExp objects outside of `.filter` loops and escape user input before processing Turkish replace callbacks.

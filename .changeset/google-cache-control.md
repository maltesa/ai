---
'@ai-sdk/google': patch
---

feat(google): add `cacheControl` provider option

`providerOptions.google.cacheControl` (and `providerOptions.vertex.cacheControl`) is forwarded as the top-level `cacheControl` field of `generateContent` and `streamGenerateContent` requests. Google announced request-level cache control for Gemini 4 and later models starting January 12, 2027, when cache writes are billed at 1.25x the standard input token price by default. Google's guidance is to send `cacheControl: { mode: 'off' }` to turn caching off for a request. The API rejects the field before the rollout.

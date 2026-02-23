---
'@vercel/express': patch
'@vercel/hono': patch
---

Refactored to use `generateNodeBuilderFunctions` from `@vercel/build-utils`, reducing code duplication and removing `@ts-expect-error` comments.

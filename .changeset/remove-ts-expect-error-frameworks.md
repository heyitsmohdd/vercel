---
'@vercel/nestjs': patch
'@vercel/koa': patch
'@vercel/h3': patch
'@vercel/fastify': patch
'@vercel/elysia': patch
---

Removed `@ts-expect-error` comments since `NodeBuildOptions` and `NodeBuild` types are now properly exported from `@vercel/node`.

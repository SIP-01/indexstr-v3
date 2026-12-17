# Versioning and maintenance policy

**Indexstr v3 is the canonical, newest Indexstr generation and the primary development target.**

## Repository roles

- `SIP-01/indexstr-v3`: current implementation; new features, UX work, protocol integrations, security fixes, and performance work land here first.
- `SIP-01/indexstr-v2`: legacy generation; maintenance and narrowly scoped compatibility/security fixes only.
- `SIP-01/indexstr`: original legacy generation; maintenance and narrowly scoped compatibility/security fixes only.

## Change policy

1. Build new capabilities in v3 first.
2. Keep v3 aligned with the canonical SIP-01 specification and shared protocol contracts.
3. Do not copy code or deploy artifacts between generations without an explicit compatibility review.
4. Backport a fix to v2 or v1 only when users still depend on the affected behavior and the fix can be applied safely.
5. Keep older production deployments available unless a separate migration and retirement plan is approved.
6. Verify repository, Vercel project, deployment target, and domain before every release.

This policy does not claim that v1 or v2 are archived, nor that their deployments are retired. It establishes v3 as the forward development line while preserving the older generations.

## Release gate

Before a v3 production release, run the repository's documented test/build checks, review protocol compatibility, and smoke-test the exact v3 deployment. Never point a v3 domain at a different generation's build.

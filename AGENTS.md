<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# MeraMart client
Full requirements are in PROMPT.md. Read it before building or changing a feature.

## Rules
- JavaScript only, Next.js App Router, Tailwind CSS.
- Never change the API contract, env names, routes or auth flow.
- Better Auth only. No custom JWT, no tokens in localStorage.
- No hardcoded or fake product or dashboard data.
- Every screen must look premium: reuse the shared Button, ProductCard, colour tokens and section heading.
- Support light and dark mode, mobile to desktop, and reduced motion.
- Every data view needs loading, empty and error states.
- Complete files only, no placeholders or TODOs.
- Never print or commit secrets or .env files.

## Workflow
- One feature at a time, then wait for "next".
- After each feature, run the build, fix errors, and suggest the commit message.
- Do not commit or push unless asked.

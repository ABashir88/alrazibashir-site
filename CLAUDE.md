# Rules for Claude in this repo
- Next.js 16 App Router. Routes live in app/ at the repo root. Never create src/app/: Next.js ignores it when app/ exists.
- Components live in src/components and are imported with the @/ alias (it maps to src/).
- Career numbers live in app/hiring/page.tsx. That file is the source of truth.
- Package manager is npm. Never add pnpm or yarn lockfiles.
- Never run git rm, rm -r, git reset --hard, or a force push without asking first.
- Before any push, npm run lint and npm run build must pass.
- Keep changes small. Don't add a dependency for a few lines of code.
- After changing any career number, run the claims-checker agent.

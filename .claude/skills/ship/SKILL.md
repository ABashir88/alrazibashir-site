---
name: ship
description: Lint, build, summarize the change in plain English, then commit and push. Stops if anything fails.
disable-model-invocation: true
---
1. Run `npm run lint` and `npm run build`. If either fails, stop, explain the error in plain English, and do not commit.
2. Run `git status` and `git diff --stat`. If any file under app/ or src/ was deleted, stop and ask me before continuing.
3. Summarize what changed in 2 to 4 plain sentences and suggest a commit message. Wait for my OK.
4. Commit and `git push` (never force). Tell me the commit hash.

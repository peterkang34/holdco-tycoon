---
name: release
description: Checks and updates to make before merging a Holdco Tycoon change to main, which deploys it to production.
---

# Before merging to main

1. Run `npx tsc -b`, `npx vitest run`, and `npm run build`. CLAUDE.md names the one test that is already failing. Anything else needs fixing first.
2. If scoring, valuation, or game constants changed, use the `balance-change` skill.
3. Update what the change affects:
   - `src/data/changelog.ts` for anything players would notice
   - `UserManualModal.tsx` and `mechanicsCopy.ts` if a rule changed
   - `docs/scenario-challenges.md` if scenarios changed
   - `CLAUDE.md` only for something the code can't show, with the reason
4. If there is a new file in `docs/migrations/`, tell Peter. It has to be run on Supabase before the code that needs it goes live.
5. Stage files by name. The repo is public, so check that nothing private is included.

Report what you ran, what you skipped, and anything Peter has to do by hand.

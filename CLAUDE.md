# Holdco Tycoon

A browser game about building a holding company. Players buy, run, and sell businesses over 10 or 20 yearly rounds. Live at https://game.holdcoguide.com.

React, Vite, TypeScript, Tailwind, and Zustand, with Vercel functions in `api/`, Supabase for accounts and history, and Vercel KV for leaderboards. The game rules are plain TypeScript in `src/engine/`.

This repo is public. Private design notes live in `_secret-sauce/`, which git ignores. Never commit them, and don't copy their content into tracked files.

## Commands

```bash
npm run dev
npx tsc -b        # type check; Vercel's build is as strict as this, tsc --noEmit is not
npx vitest run    # full suite, about a minute
npm run build
```

Run the type check and the tests before every commit. One test currently fails the same way every time: the Normal-Quick "aggregate coverage" playtest, because no simulated strategy makes an all-cash purchase in that mode. Treat any other failure as new.

Merging to `main` deploys to production if the change touches `src/`, `api/`, or the build config.

## Before you start

- If a request would break tests, cause a regression, or work against the structure below, say so before building it.
- If the scope is unclear, ask. A small fix shouldn't turn into a new system.
- For a bug, find the cause in the code first, then fix that rather than the symptom.

## Rules for game logic

- Money is stored in thousands, so 1000 means $1M.
- **Changes to scoring, valuation, or game constants need a before-and-after simulation.** The tests check that the rules hold, not that a change did what you meant. Use the `balance-change` skill.
- **A business's value and its debt must be counted from the same set of businesses.** For about four months, tuck-ins counted toward value while their seller notes were left out, which inflated scores for leveraged roll-ups.
- **A new business `status` affects every `status === 'active'` filter.** Search for all of them and decide each one on purpose.
- **Totals that are stored, such as `state.totalDebt`, must be updated by every action that changes their inputs.** Otherwise calculate them when needed.
- **A button and the action behind it must use the same eligibility check.** When they differ, the button shows and does nothing. Mode restrictions go through `isActionBlocked` in `src/data/modeGating.ts`.
- Put new mode logic in its own module instead of adding to `useGame.ts` or `AllocatePhase.tsx`, which are already thousands of lines long.
- If you change the shape of saved games, add a migration in `src/hooks/migrations.ts`.

## Rules for the server

- Calculate scores, multipliers, and duplicate checks on the server. Values sent by the browser can be forged.
- Prevent duplicates with a unique index and `ON CONFLICT`. Checking first and then inserting lets two requests through at once.
- Secret and token checks must fail when either side is missing. Test that a value exists before comparing it. With `CRON_SECRET` unset, `Bearer undefined` used to pass. A claim with no token matched entries that had none, so a player could take someone else's game. Check a token's format too.
- Compare passwords with `timingSafeEqual` on SHA-256 digests, as in `api/admin/verify.ts`.
- Admin endpoints use `verifyAdminToken`. Player endpoints use `getPlayerIdFromToken`.
- Don't put raw request fields into an AI prompt. Use the helpers: `promptNum` for numbers and money, `promptStat` for short stats that may be a number or text, `promptList` for arrays of short text, and `sanitizeString` for other text.
- Player AI endpoints must call `validateAIRequest`. It applies the per-IP limit and a daily cap on calls across all players, 20,000 unless `AI_DAILY_CALL_LIMIT` is set. Over the cap it returns a 503, and the game carries on without AI text.
- Player features use the cheaper model, `AI_MODEL` in `api/_lib/ai.ts`, because they run on every game. `AI_MODEL_STRUCTURED` is for admin tools. Longer prompts need longer timeouts.
- KV sorted sets return entries as strings or as objects. Read leaderboard entries with `parseLeaderboardMember()`, and test both forms.
- Supabase returns at most 1,000 rows unless you set a limit.
- Data that changes often needs a short cache. A 24-hour cache once hid new debriefs for a day.

## Rules for the interface

- Saves that run as the player leaves need `fetch` with `keepalive: true`, or closing the tab loses them.
- `useIsMobile()` switches at 768px, which matches Tailwind's `md:`, not `sm:`.
- When adding a field to something shown on screen, follow it from the API through the service to the component. A field has been dropped in the middle before.

## When you add or change a feature

- Player-facing changes go in `src/data/changelog.ts`.
- Rule changes go in `UserManualModal.tsx` and `mechanicsCopy.ts`. Add the old wording to `BANNED_COPY_PATTERNS` so it can't come back.
- New features need a key in `src/engine/__tests__/playtest/coverage.ts`. The steps are at the top of that file.
- The coverage, exhaustiveness, and parity tests in `src/engine/__tests__/` fail when a new type, event, or calculation isn't handled everywhere. Fix the gap instead of loosening the test.

## Where to find more

- Scenario Challenges have their own rules. Read `docs/scenario-challenges.md` before changing them.
- Plans go in `plans/`, and lasting decisions go in `docs/`.
- Skills: `balance-change` for scoring and economy changes, and `release` before a deploy.

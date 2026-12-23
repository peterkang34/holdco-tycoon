# Scenario Challenges

Themed, time-limited games of 3 to 30 years that an admin sets up. Each has its own leaderboard. These are the rules that aren't obvious from any one file.

## Kept separate from the main game

- **Scenario games earn no achievements.** Otherwise a rigged scenario would be an easy way to unlock sectors. This is enforced in the browser (`shouldEarnAchievements` in `src/hooks/useUnlocks.ts`) and on the server (`api/_lib/achievementBackfill.ts`). Keep both, because the server recalculates achievements from game history.
- **Achievement locks are lifted inside a scenario.** The scenario's own `allowedSectors` decides what is available. Two places have to agree:
  - which sectors can appear: `getAvailableSectors(..., isScenario)` in `src/data/sectors.ts`
  - how often they appear: scenario deals pass `UNLOCKABLE_SECTOR_IDS` as the player's unlocked sectors

  If only the first is done, locked sectors show up too rarely.
- Peer challenges are different. They keep the normal locks so that both players get the same game.
- Leaderboards are separate from the global one but share the submit code in `api/_lib/leaderboardCore.ts`.

## Publishing

- A scenario's settings are locked once it is first activated and `publishedAt` is set. After that only `isActive` and `isFeatured` can change. To revise one, duplicate it.
- Deleting a scenario saves its leaderboard to Postgres first, and stops if that fails. A weekly job also saves a copy.

## The builder

- The admin form edits a draft, and `compileDraft.ts` turns it into the full config. Don't edit the config by hand.
- The random seed passes through unchanged. A new seed would change the game for everyone already on that leaderboard.
- Fields the form doesn't know about are kept in `passthrough`.
- Admin screens load configs with `validate: false`, so a draft with errors can still be opened and fixed.
- Keep admin tokens out of `src/data/scenarioBuilder/`, so that players could use the builder later.

## Playing

- Players need an account. The browser prompts for sign-in, and `api/scenario-challenges/submit.ts` returns a 401 without a verified player. The admin preview doesn't need one.
- `VITE_SCENARIO_CHALLENGES_ENABLED` controls whether players can see scenarios. The options are explained in `src/utils/featureFlags.ts`. Admin tools ignore this setting.

## Database

Scenario tables start with migration `005`. Migrations `006` and `007` need `005` to have run first.

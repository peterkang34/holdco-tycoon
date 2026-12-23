---
name: balance-change
description: Paired before-and-after simulation for any change to scoring, valuation, game constants, or store logic that alters the game's economics. Run it before committing.
---

# Checking a balance change

Passing tests don't clear a balance change. The tests check that the rules hold, not that the change did what you meant.

In August 2026 a scoring change aimed at over-leveraged play was committed without a simulation. A 288-run comparison afterwards showed it hurt careful strategies more than aggressive ones, and it was reverted.

## Steps

1. Write a script outside the repo so it survives switching commits. Import `runPlaytest` from `src/engine/__tests__/playtest/simulator` and `ALL_STRATEGIES` from `strategies` in the same folder.
2. Run every strategy with about 12 seeds across all four difficulty and length settings. Record FEV, EV, total score, grade, and each score dimension separately.
3. Run it on the commit before the change and again on the change, with the same seeds.
4. Compare the two and say which dimension moved, and for which strategies.

## Reading the result

- "Scores changed" isn't a finding. The question is whether the change hit the play style it was aimed at harder than the others.
- If the thing you meant to change didn't move, the simulation probably never reached that code. Write a direct test for it. Simulated strategies rarely do tuck-ins, so check roll-up valuation with `calculateExitValuation`.
- Make sure the old code really produces the baseline you're comparing against.
- Check any new cap or threshold against real leaderboard and game data. A cap proposed from reading code alone was 125 times below the actual record and would have deleted the top six entries.
- Before changing a fallback value, find out which saved records depend on it. `git log -S"<value>"` helps.

If you only read the code and didn't run the game, say so, and run it before recommending the change.

Commit economy changes separately from cosmetic ones, with the riskiest last, so one bad change can be undone by itself.

export interface ChangelogSection {
  heading: string;
  items: string[];
}

export interface ChangelogEntry {
  date: string;
  title: string;
  sections: ChangelogSection[];
  /** Hidden entries are preserved for documentation but excluded from the public What's New modal */
  hidden?: boolean;
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: 'December 23, 2026',
    title: 'Fuller Yearly Summaries',
    sections: [
      {
        heading: 'Yearly Summary',
        items: [
          'Fixed a bug where the AI-written yearly summary could miss some of what you did in a busy year. The list of your actions was cut short, so later items such as paying down debt, distributions, and buybacks were left out. The full list is now used.',
        ],
      },
    ],
  },
  {
    date: 'June 10, 2026',
    title: 'Platform Fixes',
    sections: [
      {
        heading: 'Platform Forging',
        items: [
          'Fixed a bug where the "Forge Platform" button for the Vertical SaaS + Services integration would silently do nothing in Scenario Challenges. The recipe was gated behind an achievement that scenario runs can never earn, so the button appeared but the click never took. Scenario Challenges now suspend that gate — if your businesses qualify, you can forge it. (Other platform recipes were unaffected.)',
        ],
      },
      {
        heading: 'Add to Platform',
        items: [
          'Fixed the "Add to platform" button so it no longer appears in Business School mode, where adding businesses to an existing platform isn\'t part of the curriculum — previously the button showed but the click silently did nothing.',
        ],
      },
    ],
  },
  {
    date: 'June 9, 2026',
    title: 'Scenario Leaderboards: Scores Now Appear',
    sections: [
      {
        heading: 'Scenario Challenges',
        items: [
          'Fixed a bug where a completed Scenario Challenge run could be counted on the board (the entry total went up) but never actually appear in the rankings. Your scores now show correctly — including runs you submitted before this fix. The same fix restores per-account scenario records and the archived past-challenge boards.',
        ],
      },
    ],
  },
  {
    date: 'June 6, 2026',
    title: 'Scoring Fix: Tuck-In Debt',
    sections: [
      {
        heading: 'Leveraged Tuck-Ins',
        items: [
          'Fixed a scoring bug where seller-note debt used to finance a tuck-in / bolt-on acquisition (a business folded into an integrated platform) was not subtracted from your final score, making leveraged tuck-ins look like all-cash purchases and inflating Founder Equity Value. The debt is now correctly deducted in the score, the end-game waterfall, and the value drilldowns. Bank-debt-financed tuck-ins and standalone acquisitions were already correct.',
        ],
      },
    ],
  },
  {
    date: 'June 4, 2026',
    title: 'Achievement Fixes',
    sections: [
      {
        heading: 'Deal Architect',
        items: [
          'Fixed Deal Architect so it now correctly unlocks when you close acquisitions using 4 or more unique deal structures (all-cash, seller note, bank debt, earn-out, seller note + bank debt, rollover equity, or share-funded). It previously tracked the wrong field and could never fire.',
          'The same fix restores the deal-structure breakdown and rollover-equity count in your end-of-game Operator Playbook.',
        ],
      },
      {
        heading: 'No Leverage',
        items: [
          'No Leverage now correctly requires you to actually avoid debt financing across the run. It was previously awarded to any solvent C-grade-or-better game regardless of how much leverage you used. Achievements already earned are preserved.',
        ],
      },
    ],
  },
  {
    date: 'April 11, 2026',
    title: 'Portfolio Synergies',
    sections: [
      {
        heading: 'Route Density',
        items: [
          'Distribution businesses now earn a Route Density bonus when you own 2+ businesses with adjacent sub-types.',
          '+2% margin and -15% capex for qualifying distribution businesses. Shared warehouses and overlapping routes drive real efficiency.',
        ],
      },
      {
        heading: 'Sub-Type Specialization',
        items: [
          'Own 3+ businesses of the same sub-type to earn a specialization bonus: +0.75% margin and +4% integration success.',
          'Earn the Sector Specialist achievement to unlock enhanced tiers with growth bonuses and stronger integration rates.',
          'Rewards going deep in a niche — the "HVAC king" strategy is now mechanically supported.',
        ],
      },
      {
        heading: 'Vertical SaaS + Services Recipe',
        items: [
          'New cross-sector platform recipe: combine a SaaS business with 2+ services businesses in the same vertical.',
          '+5% margin, +3% growth, +2.0x exit multiple — the most powerful cross-sector recipe in the game.',
          'Unlocks after earning the Vertical Integrator achievement or 14 total achievements.',
        ],
      },
      {
        heading: 'New Achievement',
        items: [
          'Vertical Integrator (rare): Forge a platform, acquire businesses in 3+ sectors, and finish with a B grade or better.',
        ],
      },
    ],
  },
  {
    date: 'April 10, 2026',
    title: 'Stability & Polish',
    sections: [
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed deal sort/filter freezing when pipeline contained malformed deals.',
          'Fixed prestige sector unlocks being revoked mid-game if auth state changed. Unlocks are now snapshotted at game start.',
          'Fixed FEV/fund value chart lines not rendering in strategy debriefs.',
          'Fixed LP Whisperer achievement threshold (90 → 80) to align with 10/10 PE score.',
          'Fixed equity raise option incorrectly appearing in PE Fund mode deal modal.',
          'Fixed achievement triggers missing dependency updates for LP satisfaction and restructuring state.',
          'Raised FEV validation cap to $10T — legitimate late-game holdcos were hitting the old $100B ceiling.',
        ],
      },
    ],
  },
  {
    date: 'April 1, 2026',
    title: 'Accounts & Sign-In',
    sections: [
      {
        heading: 'Google Sign-In',
        items: [
          'Sign in with Google — one-click account creation and login.',
          'Magic link email sign-in still available as an alternative.',
          'Anonymous game progress is automatically preserved when you create an account.',
        ],
      },
      {
        heading: 'Auto-Save',
        items: [
          'Every game is now automatically saved to your history — no action needed.',
          'Your strategy playbook, score, and debrief are preserved even if you close the tab mid-game.',
        ],
      },
      {
        heading: 'Legal',
        items: [
          'Added Privacy Policy and Terms of Service (accessible from the start screen or via #/privacy and #/terms).',
        ],
      },
    ],
  },
  {
    date: 'March 28, 2026',
    title: 'Strategy Debriefs & PE Analysis',
    sections: [
      {
        heading: 'Smarter Strategy Debriefs',
        items: [
          'Strategy debriefs are now tailored to your game mode — holdco, PE fund, and bankrupt games each get mode-specific analysis.',
          'PE Fund debriefs analyze MOIC, IRR, carry waterfall, LP satisfaction trajectory, and capital deployment pacing.',
          'Debriefs reference real capital allocator frameworks from Invest Like the Best podcast episodes.',
          'Previously generated debriefs now appear in your strategy library and public playbook links.',
        ],
      },
      {
        heading: 'PE Fund Mode',
        items: [
          'LP satisfaction score is now visible during gameplay with a 5-tier mood indicator (Delighted → Critical).',
        ],
      },
    ],
  },
  {
    date: 'March 24, 2026',
    title: 'Business School Mode',
    sections: [
      {
        heading: 'Learn the Ropes',
        items: [
          'New Business School mode — a guided 2-year tutorial that teaches holdco fundamentals step by step.',
          '15-step checklist walks you through your first acquisition, operational improvements, shared services, and more.',
          'Curated deals and events designed to teach without overwhelming. Emerald-themed UI.',
          'Earn the B-School Graduate achievement on completion.',
          'Graduation diploma with performance summary and nudge to create an account.',
        ],
      },
      {
        heading: 'Quality of Life',
        items: [
          'Quick rematch button on game over — restart with the same settings in one click.',
          '"Try this next" suggestions after each game based on what you haven\'t tried yet.',
          'Enriched drilldown tables with attribution columns showing where value came from.',
        ],
      },
    ],
  },
  {
    date: 'March 21, 2026',
    title: 'Growth & Retention Update',
    sections: [
      {
        heading: 'Achievements & Progression',
        items: [
          '2 new achievements: Trophy Hunter (acquire a $75M+ EBITDA business) and Cash Flow King (end the game with 70%+ cash conversion).',
          'Achievement browser now has category filters and rarity labels (common, uncommon, rare, epic).',
          'Achievements that contribute toward sector unlocks now show unlock hints.',
        ],
      },
      {
        heading: 'Prestige Titles',
        items: [
          'New 7-tier prestige title system based on games played, average score, achievements earned, and grades. From Rookie Allocator to Legendary Allocator.',
          'Your prestige title is displayed on your profile and visible to other players on the leaderboard.',
        ],
      },
      {
        heading: 'Progression UX',
        items: [
          'Locked sectors now appear below the sector picker on the start screen, showing your progress toward unlocking them.',
          'Locked platform recipes appear in the forge section, showing which sectors and sub-types are needed.',
          'New celebration modal when you create an account — shows your achievement history, prestige title, and unlocked sectors.',
        ],
      },
    ],
  },
  {
    date: 'March 21, 2026',
    title: 'Oil Shock Market Event',
    sections: [
      {
        heading: 'Geopolitical Crisis — Oil Shock',
        items: [
          'New global event: an energy crisis disrupts supply chains and consumer spending. 3% probability, blocked in early rounds.',
          'Three strategic choices: Hunker Down (preserve cash, halve margin damage), Go Hunting (buy distressed deals at 25% off, but existing portfolio takes -2ppt margin), or Pass Through Costs (preserve margins, lose revenue based on business quality).',
          'Every sector has a unique oil sensitivity (-0.4 to 1.5). Distribution and restaurants get hammered; SaaS and private credit barely notice.',
          'In 20-year mode, the shock cascades over 2 rounds — a cost shock followed by a demand aftershock. 10-year mode resolves in 1 round.',
          'Distressed deals appear during the crisis. Cash-rich holdcos can pick up bargains while others hunker down.',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed several event counter fields (recession probability, talent market shift, private credit boom, oil shock) not persisting across save/load.',
        ],
      },
    ],
  },
  {
    date: 'March 17, 2026',
    title: 'Turnaround System Overhaul',
    sections: [
      {
        heading: 'Turnarounds Are Real Now',
        items: [
          'Turnarounds are now a genuine strategic alternative to buying higher-quality businesses — asymmetric acquisition discounts make Q1/Q2 businesses significantly cheaper.',
          'Improvements split into Stabilization (available at any quality) and Growth (requires Q3+). Stabilize before you grow — just like real PE.',
          'Scaling exit premium: +0.15x per quality tier improved via turnaround (was flat +0.25x at 2+ tiers). A Q1→Q4 transformation now earns +0.45x.',
          'Ceiling mastery bonus: businesses that reach their sector quality ceiling via turnaround earn +2ppt margin and +1% growth.',
        ],
      },
      {
        heading: 'Better Programs',
        items: [
          'Success rates increased across all programs (70-80% range). Risk lives in the capital commitment, not the dice roll.',
          'Standard mode durations reduced by 1 round each (T1: 3yr, T2: 4yr, T3: 5yr). More post-turnaround upside time.',
          'Failure damage increased (8-15%) — failed turnarounds hurt more, but succeed more often.',
          'Tier annual costs reduced: T2 $300K (was $450K), T3 $500K (was $700K).',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed turnaround cleanup on all sale paths — selling a business mid-turnaround now properly removes the active turnaround.',
          'Fixed platform dissolution missing on several sale paths (unsolicited offer accept, distressed sale, succession sell).',
          'Quality drop events now properly reset turnaround exit premium tracking.',
          'Seller deception choices now logged in action history.',
        ],
      },
    ],
  },
  {
    date: 'March 16, 2026',
    title: 'Achievement & Sector Polish',
    sections: [
      {
        heading: 'Achievement Fixes',
        items: [
          'Fixed 6 server-side achievement evaluation bugs — No Leverage, Debt Free, Recession Buyer, and Diversification Play now track correctly across all games.',
          'Locked achievements in My Stats now show their description so you know what to aim for.',
        ],
      },
      {
        heading: 'Prestige Sector Polish',
        items: [
          'Replaced real company names in Aerospace, Private Credit, Fintech, and Media name generators with original fictional names.',
          'Renamed "Revenue-Based Finance" to "Factoring / Merchant Cash Advance" — more realistic for LMM deal flow.',
          'Renamed "Sports Media / Broadcasting Rights" to "Regional Sports Network / Content" — better reflects acquirable businesses at LMM scale.',
        ],
      },
    ],
  },
  {
    date: 'March 15, 2026',
    title: 'Player Profiles & New Sectors',
    sections: [
      {
        heading: 'Player Profiles',
        items: [
          'Click any verified player on the leaderboard to view their profile — stats, achievements, strategy, and recent games.',
          'Your own profile is accessible too — a shareable snapshot of your career.',
          'Achievement comparison: see which achievements other players have that you haven\'t earned yet.',
        ],
      },
      {
        heading: 'Three New Prestige Sectors',
        items: [
          'Media & Entertainment — digital media, podcasts, live events, film/TV, gaming, talent management. Unlock at 5 achievements.',
          'Fintech & Payments — payment processing, B2B payments, embedded finance, RegTech, lending, wealth tech. Unlock at 11 achievements.',
          'Aerospace & Defense — MRO, avionics, defense subsystems, aerostructures, simulation, space tech. Unlock at 11 achievements.',
          '9 new platform recipes including cross-sector combos (Media + Agency, Fintech + Private Credit, Aerospace + Industrial).',
          'Private Credit now unlocks at 16 achievements (was 11) — more sectors means more chances to earn them.',
        ],
      },
      {
        heading: 'M&A Focus Improvements',
        items: [
          'M&A Focus dropdown now includes unlocked prestige sectors — previously only standard sectors appeared.',
          'Unlocked sectors now show up in your deal flow.',
        ],
      },
    ],
  },
  {
    date: 'March 14, 2026',
    title: 'Private Credit & Achievements',
    sections: [
      {
        heading: 'Private Credit Sector (Prestige Unlock)',
        items: [
          'New prestige sector: Private Credit & Lending — 6 sub-types with unique platform recipes.',
          'Earn 16 achievements (any combination) to unlock — track your progress in the achievement browser.',
          'Owning Private Credit businesses gives a bank debt rate discount on all new deals (up to -1.50%).',
          'First-ever 3-sector platform recipe: Financial Services Conglomerate (Private Credit + Wealth Management + Insurance).',
        ],
      },
      {
        heading: 'Achievements System',
        items: [
          '28 achievements across 5 categories — milestones, feats, mastery, creative play, and mode-specific.',
          'New Creative Play category rewards unconventional strategies — Minimalist, Diversification Play, Phoenix Rising, No Leverage, and more.',
          'Achievements are now visible in My Stats — see what you\'ve earned across all games.',
          'Community leaderboard shows achievement badges for each player.',
          'Per-game achievement breakdown in game history details.',
        ],
      },
    ],
  },
  {
    date: 'March 14, 2026',
    title: 'Game Over Screen Redesign',
    sections: [
      {
        heading: 'New Layout',
        items: [
          'FEV is now the hero — your Founder Equity Value (or Carry Earned in PE mode) is front and center.',
          'Collapsible FEV breakdown — see exactly how portfolio value, debt, ownership, and multipliers produce your final number.',
          'Unified achievements section — see what you unlocked this game with unique emoji icons, and browse all 21 achievements in a full-screen modal.',
          'Score breakdown demoted — your grade is still there, now with per-dimension tips to help you improve.',
        ],
      },
      {
        heading: 'Quality of Life',
        items: [
          'Portfolio companies list and FEV breakdown default to collapsed — less scrolling on mobile.',
          'Responsive bankruptcy headers — "BANKRUPT" and "FUND COLLAPSE" scale properly on small screens.',
          'Better touch targets throughout for mobile players.',
        ],
      },
    ],
  },
  {
    date: 'March 9, 2026',
    title: 'LP Interaction Overhaul (PE Fund Mode)',
    sections: [
      {
        heading: 'LP Engagement',
        items: [
          'LP Satisfaction gauge now visible on the dashboard — see your LPs\' mood at a glance.',
          'LPAC governance is live — large deals now trigger LP Advisory Committee review with approval/denial feedback.',
          'LPs react to market events — Edna and Chip comment on recessions, booms, and portfolio headwinds.',
          'LPs react to your deals — commentary on expensive entries, leveraged structures, good values, and harvest-period acquisitions.',
        ],
      },
    ],
  },
  {
    date: 'March 8, 2026',
    title: 'Market Event Overhaul',
    sections: [
      {
        heading: 'New Events',
        items: [
          'Yield Curve Inversion — a warning signal that doubles recession probability next year.',
          'Talent Market Shift — high-talent sectors take a temporary margin hit (2 rounds).',
          'Private Credit Boom — bank debt rates drop 1.5% for 3 rounds.',
          'Cyber Breach — a data breach hits one of your businesses. Upgrade security, settle, or absorb the damage.',
          'Antitrust Scrutiny — regulators question your sector concentration (3+ same-sector businesses). Divest, fight, or restructure.',
          'Competitor Acquisition — a rival in your sector gets acquired. Accelerate, differentiate, or absorb the pressure.',
        ],
      },
      {
        heading: 'Balance & Fixes',
        items: [
          'Tax Strategy filler event now grants a permanent +1ppt margin boost (cost increased to $200-350K).',
          'Anti-repeat cooldown prevents back-to-back recessions, crises, and credit tightening.',
          'Portfolio events now shuffle order each year for better variety.',
          'PE Fund mode gets tailored quiet year flavor text and LP satisfaction reactions to global events.',
          'Fixed 10 sector event descriptions that incorrectly said "margin compression" instead of "revenue decline".',
          'Added Generational Wealth Transfer positive event for Wealth Management sector.',
        ],
      },
    ],
  },
  {
    date: 'March 7, 2026',
    title: 'PE Fund Endgame Incentives',
    sections: [
      {
        heading: 'Balance',
        items: [
          'Forced Liquidation Discount — unsold Year 10 businesses now sell at 90% of market value. Sell early for full value.',
          'Supercarry — your carry multiplier scales with Net IRR (0.70x\u20131.30x). Distribute early to boost IRR and earn bonus carry.',
        ],
      },
    ],
  },
  {
    date: 'March 7, 2026',
    title: 'PE Fund Manager Mode',
    sections: [
      {
        heading: 'New Game Mode',
        items: [
          'PE Fund Manager — manage a $100M fund with LP capital, a 10-year life, and a 20% carry above an 8% hurdle rate.',
          'Two LP characters (Edna Morrison and Chip Henderson) react to your performance with dynamic commentary.',
          'LPAC governance — large acquisitions require LP Advisory Committee approval based on satisfaction.',
          'DPI distributions — return capital to LPs to build DPI and improve IRR timing.',
          'Management fee ($2M/year) deducted automatically from fund cash.',
          'Forced liquidation at Year 10 with carry waterfall showing your final compensation.',
          'Separate 6-dimension PE scoring system (Return Generation, Capital Efficiency, Value Creation, Deployment Discipline, Risk Management, LP Satisfaction).',
          'PE Fund tab on the global leaderboard — ranked by carry earned.',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'Next Year Forecast now accounts for expected EBITDA growth from improvements, shared services, sector focus, diversification, and competitive position — previously showed pessimistic projections.',
          'Management fee ($2M) now correctly deducted in Year 1 cash flow waterfall.',
          'DPI distribution toasts now show actual DPI value and check 1.0x milestone before 0.5x.',
          'New acquisitions in PE mode get a 1-year covenant grace period — no more immediate breach from inherited leverage.',
        ],
      },
      {
        heading: 'Save Migration',
        items: [
          'v36 → v37: PE Fund Manager fields backfilled with defaults for existing saves.',
        ],
      },
    ],
  },
  {
    date: 'March 6, 2026',
    title: 'Deal Cost Clarity & MOIC Consistency',
    hidden: true,
    sections: [
      {
        heading: 'Bug Fixes',
        items: [
          '"Cash Invested" now shows your actual cash outlay separately from total deal cost (including debt) on business cards, sell confirmations, and unsolicited offers.',
          'Fixed MOIC scoring inconsistency — active and sold businesses now use consistent gross valuation.',
          'Platform forging cost now properly tracked in total invested capital.',
        ],
      },
      {
        heading: 'Save Migration',
        items: [
          'v35 → v36',
        ],
      },
    ],
  },
  {
    date: 'March 6, 2026',
    title: 'AI Cost Optimization',
    hidden: true,
    sections: [
      {
        heading: 'Under the Hood',
        items: [
          'Deal backstories now load on-demand when you click "Company Story" instead of pre-loading all deals.',
          'Business update narratives are smarter about when to use AI vs fallback text.',
          'Event narratives use high-quality handwritten templates directly.',
          'Removed unused API endpoints.',
        ],
      },
    ],
  },
  {
    date: 'March 6, 2026',
    title: 'Player Stats Upgrade',
    sections: [
      {
        heading: 'Bug Fixes',
        items: [
          'Average score now correctly excludes legacy games that predate the scoring system — your avg should jump a few points if you had old claimed games.',
        ],
      },
      {
        heading: 'Improvements',
        items: [
          'Full game history — see ALL your past games with "Load More" pagination (was limited to 20).',
          'Expandable game rows — click any game with score data to see a radar chart breakdown, deal activity, capital moves, and anti-patterns.',
        ],
      },
    ],
  },
  {
    date: 'March 5, 2026',
    title: 'Leaderboard Fix',
    hidden: true,
    sections: [
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed leaderboard validation caps that silently rejected scores above $500B FEV — raised to $5T.',
          'Score submission failures now show an error message with a Retry button instead of failing silently.',
        ],
      },
    ],
  },
  {
    date: 'March 4, 2026',
    title: 'Admin: Sourcing Analytics',
    hidden: true,
    sections: [
      {
        heading: 'Admin',
        items: [
          'M&A sourcing usage counts (Source Deals, Proactive Outreach, SMB Broker) now tracked per game and visible in admin Community and Overview tabs.',
        ],
      },
    ],
  },
  {
    date: 'March 4, 2026',
    title: 'Account Tools & Insights',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Performance Trend — sparkline chart in My Stats shows your score trajectory across recent games, with grade-colored dots and hover tooltips.',
          'vs Community — see how your average score and best FEV stack up against all players.',
          'Export My Data — download all your game history, stats, and profile as a JSON file from the account menu.',
          'Delete Account — permanently remove your account from the account menu. Leaderboard entries remain but become anonymous.',
          'Privacy Policy — accessible from the sign-up modal and the intro screen footer.',
        ],
      },
    ],
  },
  {
    date: 'March 3, 2026',
    title: 'Player Accounts & Stats',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Create an account with Google or Magic Link to track your stats across games. Your anonymous progress is preserved — no data lost.',
          'My Stats dashboard — view your personal records, grade distribution, strategy profile, mode breakdown, and full game history.',
          'Claim your past games — link pre-account leaderboard entries to your new profile.',
          'Verified badge (✓) appears next to your initials on the leaderboard when you have an account.',
          '"You" indicator highlights your entries on the global leaderboard.',
        ],
      },
    ],
  },
  {
    date: 'March 3, 2026',
    title: 'Real Pro Sports Teams',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Pro Sports Franchises now feature 200 real teams across 8 leagues — NFL, NBA, MLB, NHL, EPL, MLS, WNBA, and NWSL. Each team has unique valuations reflecting real-world franchise values.',
          "Added women's leagues (WNBA and NWSL) with valuations in the hundreds of millions — more accessible entry points for Family Office play with flexible deal structures including seller notes and earn-outs.",
          'League badges now appear on deal cards and business cards, showing which league each franchise belongs to.',
          'One team per league — once you own a Cowboys, no more NFL teams appear in your pipeline.',
        ],
      },
    ],
  },
  {
    date: 'March 2, 2026',
    title: 'Admin Analytics Redesign',
    sections: [
      {
        heading: 'Behind the Scenes',
        items: [
          'Redesigned admin Strategy & Balance tab with player strategy insights, score dimension analysis, and archetype effectiveness breakdowns.',
          'Leaderboard entries now include full strategy data — score breakdown, deal activity, capital management, and more.',
          'Fixed deal structure histogram to track all structures per game instead of just the most-used one.',
          'Admin leaderboard tables now show all active multipliers (difficulty, restructuring) and compute Adjusted FEV correctly.',
        ],
      },
    ],
  },
  {
    date: 'March 1, 2026',
    title: 'Family Office Overhaul',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Family Office tutorial modal — a 4-page amber-themed walkthrough explains FO capital, restrictions, scoring, and strategy when you first enter FO mode.',
          'AI narratives now recognize Family Office mode — year chronicles reference stewardship, legacy, MOIC progress, and institutional tone instead of generic holdco building.',
          'Equity demand events no longer fire in Family Office mode — cap table is locked during FO play.',
        ],
      },
      {
        heading: 'UI Improvements',
        items: [
          'New desktop bottom action bar during Allocate phase — always-visible cash, tab shortcuts (with scroll-to-top), and End Year button so you never have to scroll back up.',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed equity raises being incorrectly blocked after sourcing deals — metrics now recalculate after every cash-changing action so intrinsic value per share stays accurate.',
          'Equity raise error messages now show the actual reason (negative equity vs. ownership floor vs. cooldown) instead of always blaming the 51% floor.',
          'Fixed mobile back-to-top button not working — was scrolling a non-scrollable div instead of the window.',
        ],
      },
    ],
  },
  {
    date: 'March 1, 2026',
    title: 'Shareholder Distributions Redesign',
    sections: [
      {
        heading: 'UI Improvements',
        items: [
          'Distribution card now shows your founder share alongside total distributions — see exactly how dilution affects your take-home.',
          'Dynamic scoring guidance replaces the static text wall — tells you whether now is a good time to distribute based on your ROIIC and leverage.',
          'In Full Game mode, progressive hints build anticipation as your founder wealth grows toward key milestones.',
          'Instructions modal updated to match the new card name.',
        ],
      },
    ],
  },
  {
    date: 'March 1, 2026',
    title: 'Feedback Polish',
    sections: [
      {
        heading: 'UI Improvements',
        items: [
          'Complexity cost now shows shared services offset math in the cash flow waterfall — see exactly how much your infrastructure investment saves.',
          'Multiple spread uses a 5-color gradient (green → blue → yellow → orange → red) instead of binary green/red, so you can read value creation at a glance.',
          'Market cycle tooltip now shows the last 4 global events as colored dots with sentiment scores, explaining how the current phase was determined.',
          'Moat tier tooltip now shows a progress bar toward the next tier plus a factor-by-factor checklist of what\'s active and what to improve.',
          'Ownership history now shows a colored quality dot and annotation — founder-owned businesses get a small improvement bonus, while multi-sponsor assets face diminishing returns.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Portfolio complexity cost now scales non-linearly in Full Game mode (exponent 1.3×) — adding a 6th business costs slightly more than a 5th, and the penalty accelerates from there. Quick Play stays linear. Cap raised from 3% to 4% of revenue to preserve strategic signal at larger portfolios.',
          'Ownership history now affects improvement efficacy: founder-owned businesses (+10%), one prior backer (neutral), two backers (-5%), three+ (-10%).',
        ],
      },
    ],
  },
  {
    date: 'March 1, 2026',
    title: 'Scoring Rebalance',
    sections: [
      {
        heading: 'Balance Changes',
        items: [
          'Tighter grade thresholds — S-rank now requires 95+ (was 90+), and all other grades shifted up accordingly. Earning an S should feel like a real achievement, not a participation trophy.',
          'Balance sheet scoring rewards optimal leverage — the 1.5-2.5x net debt/EBITDA sweet spot now earns full marks (15 pts). Being too conservative (<1x) caps you at 12 pts, reflecting real PE where zero leverage means leaving returns on the table.',
        ],
      },
    ],
  },
  {
    date: 'March 1, 2026',
    title: 'PE Playbook Update',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Multiple spread indicator — every BusinessCard now shows the gap between your entry multiple and the current exit multiple, so you can see at a glance how much value you\'ve created (or destroyed).',
          'Moat tier badge — businesses now display a moat rating (Narrow → Moderate → Wide → Fortress) based on the de-risking premium from quality signals like low revenue concentration, strong operators, and market leadership.',
          'Market cycle indicator — a new informational badge shows the current market environment (Expansion, Growth, Stable, Contraction, or Crisis) derived from recent global events. Purely informational — use it to time your acquisitions and exits.',
          'Ownership history — deals now show prior institutional ownership history in due diligence. Founder-owned businesses are typically less optimized, while multi-sponsor assets may have less low-hanging fruit.',
          'Competitive position premium — market leaders (competitive position: "leader") now earn a +0.2x exit multiple premium, reflecting the acquirer\'s willingness to pay up for dominant positions.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Portfolio complexity cost — growing past 5 active businesses (4 in Quick Play) without shared services now incurs a cash deduction of 0.3% of total revenue per excess entity, capped at 3%. Each active shared service offsets ~33% of this cost, so investing in infrastructure before scaling is rewarded.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Family Office Polish',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Philanthropy impact stories — the Family Office completion screen now shows a curated narrative about how your philanthropy contribution made a difference, with stories spanning arts & culture, global health, higher education, environmental conservation, and more.',
        ],
      },
      {
        heading: 'Fixes',
        items: [
          'FO test mode (#/fo-test) no longer routes to the leaderboard — the button now says "Back to Menu" and returns to the intro screen.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Pro Sports Franchise Updates',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Guaranteed sports events — owning a pro sports franchise now triggers a bonus sports event every year (championship runs, draft picks, scandals, media deals, and more), in addition to your normal event. The drama of franchise ownership is now front and center.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Pro Sports Franchises now operate as standalone trophy assets — merging, tuck-in acquisitions, and platform designation are disabled for this business type.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Bug Fixes & QoL',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Platform eligibility now shows progress — see which platform recipes you\'re close to unlocking with a sector EBITDA progress bar, so the threshold requirement is no longer invisible.',
          'Share-funded deal card no longer claims dilution is "permanent" — buybacks can reclaim shares as intended.',
          'Removed ghost "scoring penalty per dilution event" copy from share-funded deals — that mechanic was removed in a prior update.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Share-funded acquisitions are now unlimited per round — the old 1-per-round cap has been removed. Build your empire with stock.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Early-Game UX & Event System Overhaul',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Small Business Broker — a new $75K deal-sourcing option available from round 1. Generates 1 micro-tier deal in your focus sector. Automatically disabled once you unlock M&A Sourcing Tier 1 (upgrade path: Small Biz Broker → Source Deals → Proactive Outreach).',
          '4 new filler events with player choices: Tax Strategy Review (optimize deductions vs. aggressive filing), Industry Conference (network for deals vs. recruit talent vs. skip), Operational Audit (invest in improvements vs. cut costs), and Reputation Building (PR investment vs. community engagement vs. stay quiet).',
          'Early-game pipeline safety net — Normal mode rounds 1-3 now ensures at least 1 affordable deal appears in the pipeline, preventing dead starts.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Quiet Year frequency cap — Quiet Years are now limited to a maximum of 2 per game in 10-year mode and 4 per game in 20-year mode, preventing long stretches of uneventful gameplay.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Family Office V2 — Real Holdco Mechanics',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Family Office completely overhauled — now plays 5 rounds of real holdco gameplay (same deals, improvements, M&A) using your accumulated personal wealth.',
          'New Pro Sports Franchises sector exclusive to Family Office mode — trophy assets with the highest multiples in the game (15-35x) but the lowest margins (5-18%).',
          '25% philanthropy deduction taken upfront before FO play begins.',
          'FO performance earns a 1.0-1.5x multiplier on your main game Adjusted FEV for the leaderboard.',
          'Capital tab becomes "Debt" in FO mode — only debt management available. Equity raises, distributions, buybacks, IPO, and turnarounds are blocked.',
          'Restructuring during FO applies a 20% penalty to your FO FEV before MOIC calculation.',
        ],
      },
      {
        heading: 'Quality of Life',
        items: [
          'FO deals maintain consistent late-game pricing across all 5 rounds.',
          'FO results screen shows MOIC, multiplier earned, and legacy grade before continuing to final results.',
          'Mid-FO saves resume properly on page reload.',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: 'Smarter Public Equity Raises',
    sections: [
      {
        heading: 'Balance Changes',
        items: [
          'Public companies now issue shares at market price instead of using the private-market escalating discount.',
          'Each public equity issuance applies a -1% market sentiment penalty — Wall Street punishes dilution.',
          'Private companies keep the existing escalating discount system (10% more per prior raise, floor 10%).',
        ],
      },
    ],
  },
  {
    date: 'February 28, 2026',
    title: '7-Tier Deal Size System',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Deals now scale with what you can afford — your cash × leverage determines what shows up in the pipeline, from Micro ($500K) to Trophy ($75M+).',
          'Seven distinct deal tiers: Micro, Small, Mid-Market, Upper-Mid, Institutional, Marquee, and Trophy — each with quality floors and premium pricing.',
          'Higher-tier deals attract larger buyers (mega-cap PE, strategic/public acquirers) who pay significantly higher exit multiples.',
          'Trophy deals use sqrt-scaling: uncapped EBITDA that grows with diminishing returns as your war chest expands.',
          'Pipeline scarcity ensures rare deals stay rare — Trophy deals are capped at 2 per round.',
        ],
      },
      {
        heading: 'Balance Changes',
        items: [
          'Replaced the old Small/Medium/Large deal size system with affordability-based tier selection.',
          'Buyer premium expanded from 5 to 7 tiers, with premiums up to +5.5x for $300M+ EBITDA businesses.',
          'Sourced and proprietary outreach deals now respect your affordability level.',
          'Updated User Manual with full deal size tier reference table.',
        ],
      },
    ],
  },
  {
    date: 'February 25, 2026',
    title: 'In-Game Feedback & Bug Fixes',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Send feedback, report bugs, or request features directly from the game — accessible from all three screens.',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'Fixed expand/collapse on mobile deal cards not working correctly after filtering.',
          'Fixed rare issue where deals could appear duplicated after sourcing new deals.',
        ],
      },
    ],
  },
  {
    date: 'February 24, 2026',
    title: 'Family Office Endgame',
    hidden: true,
    sections: [
      {
        heading: 'New Features',
        items: [
          'Family Office is now fully playable — a 5-round post-game mini-game for elite 20-year players who meet all eligibility gates.',
          'Make irrevocable philanthropy commitments that build your reputation. Diversify investments across equities, fixed income, real estate, and alternatives.',
          'Choose a succession plan in Round 3: Heir Apparent, Professional CEO, or Family Council — each with different risks and legacy implications.',
          'Receive a Legacy Score (0-100) graded Enduring, Influential, Established, or Fragile across five components.',
          'Players who complete the Family Office earn a 🦅 eagle badge next to their name on the leaderboard.',
        ],
      },
    ],
  },
  {
    date: 'February 24, 2026',
    title: 'Share-Funded Acquisitions',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Public companies can now acquire businesses using stock — a 7th deal structure option ("Share-Funded") that costs $0 cash but dilutes your ownership.',
          'Share-funded deals appear as a purple card in the deal structure picker, showing shares to issue and dilution percentage.',
          'Works for both standalone acquisitions and tuck-ins into existing platforms.',
          'Each share-funded deal incurs a -5% FEV dilution penalty on top of natural ownership reduction — making it a genuine tradeoff.',
          'Game Over EV waterfall now shows the cumulative dilution penalty when applicable.',
        ],
      },
      {
        heading: 'Balance',
        items: [
          'Dilution penalty capped at 50% to prevent EV zeroing from excessive share-funded deals.',
          'Share-funded option requires stock price above $1.00 — prevents extreme dilution exploit at near-zero prices.',
        ],
      },
    ],
  },
  {
    date: 'February 24, 2026',
    title: 'IPO Pathway UI',
    sections: [
      {
        heading: 'New Features',
        items: [
          'IPO Pathway now has a full in-game UI in the Capital tab — eligibility checklist, Go Public / Stay Private buttons, and a Public Company Dashboard with stock price, market sentiment, earnings targets, and share-funded deal tracking.',
          'Earnings toasts fire each round when public — beat, missed, and analyst downgrade notifications.',
          'Game Over screen now shows an IPO Summary card (round, stock price, sentiment, shares) and a stay-private bonus note in the EV waterfall.',
        ],
      },
    ],
  },
  {
    date: 'February 23, 2026',
    title: '20-Year Mode Upgrade',
    sections: [
      {
        heading: 'New Features',
        items: [
          'Deal Inflation: Starting year 11, asking multiples inflate +0.5x/yr (cap +3.0x). Financial crises reset by -2.0x for 2 rounds.',
          'Management Succession: Businesses held 8+ years may face operator retirement. Choose: invest in external hire (75% restore), promote from within (50%+ with HR/platform bonuses), or sell at 85% fair value.',
          'IPO Pathway: At round 16+ with $75M+ EBITDA, 6+ businesses, Q4+ avg quality, and 2+ platforms, take your holdco public. Manage earnings expectations, analyst sentiment, and share-funded acquisitions.',
          'Stay Private Bonus: Declining the IPO when eligible earns a 5-10% FEV bonus — makes the private path a genuine strategic choice.',
        ],
      },
      {
        heading: 'Narrative & Polish',
        items: [
          'AI chronicles now shift voice across 5 narrative phases as your holdco matures.',
          'Business anniversaries at 5, 10, and 15 years celebrate milestones with EBITDA comparisons.',
          'Final Countdown badge appears at year 18 in 20-year games.',
          'Mode selection subtitles: Quick Play "Make your fortune" / Full Game "Build your legacy".',
        ],
      },
    ],
  },
  {
    date: 'February 23, 2026',
    title: 'Smarter Integration Penalties',
    sections: [
      {
        heading: 'Improved',
        items: [
          'Failed integration penalties now scale with acquisition size — a tiny bolt-on failing no longer cripples a large platform.',
          'Integration growth drag decays over ~3 years instead of lasting forever.',
          'Mergers receive a gentler penalty (67% of tuck-in rate) since both businesses have existing management.',
        ],
      },
      {
        heading: 'Balance',
        items: [
          'Restructuring costs increased to 15% (tuck-ins) and 12% (mergers) to compensate for the removal of permanent penalties.',
        ],
      },
    ],
  },
  {
    date: 'February 22, 2026',
    title: 'Onboarding Nudges & Narrative Fix',
    sections: [
      {
        heading: 'New',
        items: [
          'Contextual tips now appear as you play — learn about Improve, Shared Services, Roll-Up Strategy, and Selling at the right moment.',
        ],
      },
      {
        heading: 'Fixed',
        items: [
          'Event narratives no longer show recession-themed text on positive events. All 26 event types now have sentiment-matched fallback copy.',
        ],
      },
    ],
  },
  {
    date: 'February 22, 2026',
    title: '5 Quick-Win Features',
    sections: [
      {
        heading: 'New Events',
        items: [
          'Seller Deception Discovered — post-acquisition surprise when due diligence missed critical issues. Revenue drops, quality falls. Choose: invest in turnaround, fire sale, or absorb the hit.',
          'Working Capital Crunch — first-year cash surprise on new acquisitions. Inject cash, take an emergency credit line, or accept a revenue penalty.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Recessions now spawn 1-2 discounted deals at 15-25% off — rewards keeping cash reserves during downturns.',
          'Consolidation booms can now trigger in any sector where you own 3+ businesses, not just the 4 base sectors.',
          'M&A Sourcing Tier 2+ sourced deals get cooler heat (less competition), making the investment more impactful.',
        ],
      },
    ],
  },
  {
    date: 'February 22, 2026',
    title: 'Leaderboard Stability',
    sections: [
      {
        heading: 'Fixed',
        items: [
          'Switching between leaderboard tabs no longer causes layout jank on mobile — tabs with fewer entries now maintain consistent height.',
        ],
      },
    ],
  },
  {
    date: 'February 22, 2026',
    title: 'Smarter AI Narratives',
    sections: [
      {
        heading: 'Improved',
        items: [
          'AI-generated narratives now use a more capable model — deal stories, year chronicles, and post-game analysis should feel sharper and more nuanced.',
        ],
      },
    ],
  },
  {
    date: 'February 22, 2026',
    title: 'Swipe-to-Pass on Mobile',
    sections: [
      {
        heading: 'New',
        items: [
          'Swipe deal cards left to pass on mobile — no need to expand the card first.',
          'Swipe passed cards right to restore them.',
          'Undo toast appears after each swipe-pass so you can reverse a hasty dismissal.',
          'First-time players see a subtle nudge animation showing that cards can be swiped.',
        ],
      },
      {
        heading: 'Improved',
        items: [
          'Collapsed deal cards now show EBITDA on mobile for better at-a-glance evaluation.',
          'Tighter card layout fits all key metrics on smaller screens.',
          'Heat premium indicator is now compact — look for the arrow on the multiple.',
        ],
      },
    ],
  },
  {
    date: 'February 21, 2026',
    title: 'Platform Integration Robustness',
    sections: [
      {
        heading: 'Bug Fixes',
        items: [
          'Platform margin bonuses are now properly clamped at the 80% ceiling — previously a high-margin business could briefly exceed the cap.',
          'Growth rate bonuses from platform forging now correctly sync both organic and revenue growth rates.',
          'Operational improvement growth boosts are now capped at the 20% growth ceiling.',
        ],
      },
      {
        heading: 'Balance',
        items: [
          'Platform sale bonus is now tiered by recipe strength — top-tier recipes (2.0x multiple expansion) get a +0.3x sale bonus instead of the old flat +0.8x, preventing excessive stacking.',
        ],
      },
    ],
  },
  {
    date: 'February 21, 2026',
    title: 'Analytics & Admin Dashboard',
    sections: [
      {
        heading: 'Under the Hood',
        items: [
          'Completely overhauled telemetry — the game now tracks device type, session duration, and player identity across sessions for better insights.',
          'Challenge mode virality tracking — we can now see how challenges spread from creation through sharing, joining, and completion.',
          'Feature adoption tracking helps us understand which game mechanics players discover and use.',
        ],
      },
      {
        heading: 'Admin Dashboard',
        items: [
          'Redesigned admin dashboard with 7 specialized tabs: Overview, Funnel, Retention, Engagement, Balance, Challenge, and Devices.',
          'New cohort retention table shows weekly player return rates.',
          'Health alerts flag potential issues like dominant strategies, low completion rates, or mobile divergence.',
        ],
      },
    ],
  },
  {
    date: 'February 21, 2026',
    title: 'Challenge Mode Reliability',
    sections: [
      {
        heading: 'Challenge Mode',
        items: [
          'Refreshing during or after a challenge no longer loses your scoreboard — challenge context is now properly restored from your save.',
          'Refreshing on the game-over screen of a challenge now returns you to the scoreboard instead of dumping you back to the intro.',
          'Host identity is now correctly sent when auto-submitting challenge results, so the scoreboard properly recognizes the challenge creator.',
          'Passed deal history now survives page refreshes during the allocate phase.',
        ],
      },
    ],
  },
  {
    date: 'February 21, 2026',
    title: 'Balance & Scoring Fixes',
    sections: [
      {
        heading: 'Platform Building',
        items: [
          'Platform premiums now scale logarithmically beyond Scale 5 — large platform builders are properly rewarded instead of hitting a hard cap.',
          'Multiple expansion continues growing past Scale 3 (up to +2.0x for massive platforms).',
          'Merging businesses now uses EBITDA-weighted acquisition multiples and recalculates size tier premium for the combined entity.',
        ],
      },
      {
        heading: 'Scoring & Leverage',
        items: [
          'MOIC now nets out business-level debt — leveraged MOIC reflects true equity returns, not gross asset value.',
          'All remaining debt (holdco loans, seller notes, bank debt, earnouts) is settled before final scoring — no more free leverage in the last round.',
          'Balance sheet penalty is steeper above 3.5x net debt/EBITDA — aggressive leverage strategies face meaningful scoring consequences.',
        ],
      },
      {
        heading: 'Stability',
        items: [
          'Fixed business ID collisions on mobile reload (iOS Safari tab kill) that caused wrong names, failed improvements, and broken platform merges.',
          'Business-targeted actions now show a warning toast if the business is no longer available, instead of silently failing.',
          'Cash flow forecast no longer double-counts seller note payments.',
        ],
      },
    ],
  },
  {
    date: 'February 21, 2026',
    title: 'Mobile Experience Overhaul',
    sections: [
      {
        heading: 'Mobile UX',
        items: [
          'Collapsible business and deal cards on mobile — tap to expand, see key info at a glance without scrolling.',
          'Sticky "End Year" button on mobile with live cash readout — no more scrolling to the bottom.',
          'Sort your portfolio by EBITDA, FCF, MOIC, Quality, Growth, Sector, or Name.',
          'Sort and filter deals by freshness, price, EBITDA, quality, heat, multiple, sector, and affordability.',
          'Expand All / Collapse All toggle for both portfolio and deal pipeline.',
          'Dashboard shows 4 priority metrics on mobile with a toggle to reveal the remaining 5.',
          'Scroll-to-top button appears when scrolling down on mobile.',
          'Deal structuring and other modals now slide up as bottom sheets on mobile.',
        ],
      },
      {
        heading: 'Polish',
        items: [
          'Button press feedback on all primary and secondary buttons.',
          'Improved touch targets across filter chips, sort controls, and card toggles.',
        ],
      },
    ],
  },
  {
    date: 'February 20, 2026',
    title: 'Deal Generation & Challenge Links',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Fixed a bug where sourcing additional deals with sub-sector targeting could produce duplicate deals with identical financials but different names.',
          'Fixed challenge links not working for players who had previously completed a game — links were silently discarded instead of loading the challenge.',
        ],
      },
      {
        heading: 'Under the Hood',
        items: [
          'Business names are now part of the deterministic seed system for more consistent challenge mode experiences.',
        ],
      },
    ],
  },
  {
    date: 'February 20, 2025',
    title: 'Game Over Screen Navigation',
    sections: [
      {
        heading: 'Navigation',
        items: [
          'Added a "Play Again" button at the top of the Game Over screen so you can start a new game without scrolling.',
          'Refreshing the page after a game ends now returns you to the start screen instead of trapping you on the results page.',
        ],
      },
    ],
  },
  {
    date: 'February 20, 2025',
    title: 'Bug Fixes & Polish',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Fixed FCF forecast and waterfall calculations to include all debt obligations — dashboard numbers now match the actual cash flow waterfall exactly.',
          'Fixed MOIC breakdown to show actual market valuations (with all premiums and buyer-pool logic) instead of simplified sector averages.',
          'Fixed leverage ratio to correctly include integrated (bolt-on) business seller notes — previously only counted standalone businesses.',
          'Fixed FEV breakdown on the game-over screen to account for integrated platform bonuses when calculating exit valuations.',
        ],
      },
      {
        heading: 'Challenge Mode',
        items: [
          'Scores are now revealed immediately when players finish — no more waiting for the host to reveal.',
          'Removed the hidden-score step entirely for a simpler, faster experience.',
        ],
      },
      {
        heading: 'Mobile',
        items: [
          'Fixed waterfall values getting squeezed on narrow screens.',
          'Improved touch target sizes on challenge sharing buttons.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Challenge Mode: Persistent Links',
    sections: [
      {
        heading: 'Challenge Mode',
        items: [
          'Challenge and scoreboard URLs now stay in your browser address bar — bookmark them, share directly from the URL bar, or refresh without losing the link.',
          'Fixed an issue where stale challenge UI would reappear on page refresh after completing a challenge game.',
          'Challenge creators now keep their challenge context when refreshing mid-game.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Deal Evaluation Guide',
    sections: [
      {
        heading: 'User Manual',
        items: [
          'Quality Ratings section now shows a full table of how each star level affects margins, growth rates, acquisition multiples, and exit premiums.',
          'New Due Diligence Signals section explains what each signal (operator quality, revenue concentration, retention, competitive position, trend) means for gameplay — including exact integration duration, success probability modifiers, and exit de-risking premiums.',
          'New Seller Archetypes section documents all six seller types with their price impacts, heat modifiers, operator quality overrides, and quality correlations.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Challenge Mode: FEV Ranking',
    sections: [
      {
        heading: 'Challenge Mode',
        items: [
          'Challenge scoreboard now ranks players by Founder Equity Value (FEV) instead of composite score — the number that actually matters.',
          'FEV is the hero metric on all scoreboards: highlighted first in comparison tables, shown in the waiting room while scores are hidden.',
        ],
      },
      {
        heading: 'Leaderboard',
        items: [
          'Leaderboard entries now show raw FEV alongside adjusted FEV so you can see the effect of difficulty multipliers and restructuring penalties.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Manual Transparency Update',
    sections: [
      {
        heading: 'User Manual',
        items: [
          'Tuck-in acquisitions now show a full quality-to-discount table (Q5 = 5% off through Q1 = 25% off) with a worked pricing example.',
          'Integration quality section expanded with the exact synergy rates for all three outcomes (Seamless, Rocky, Troubled) across tuck-ins, standalones, and mergers — plus the probability modifiers that influence the roll.',
          'New synergy modifiers section explains how sub-type affinity (100%/75%/45%) and size ratio (Ideal through Overreach) affect synergy capture, with a worked dollar example.',
          'Integrated platform bonuses clarified: applied once at forge time, stack independently with acquisition synergies, and apply to post-synergy margins if acquired first.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Deal Pass Persistence',
    sections: [
      {
        heading: 'Bug Fix',
        items: [
          'Passing on a deal now persists across rounds — passed deals stay hidden until they naturally expire from the pipeline. Previously, passed deals reappeared the following year.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Debt Transparency Improvements',
    sections: [
      {
        heading: 'Bug Fix',
        items: [
          'Covenant headroom warnings now include seller note payments — previously only holdco and bank debt were projected, causing overly optimistic cash projections.',
        ],
      },
      {
        heading: 'UX Improvement',
        items: [
          'The cash flow waterfall now shows annual debt service cost (P&I/yr) per business instead of just outstanding balance — easier to plan around.',
          'All debt types now consistently describe their repayment as "equal annual installments (balance ÷ remaining years)" across the manual, tooltips, and capital tab.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Debt Description Accuracy',
    sections: [
      {
        heading: 'Copy Fix',
        items: [
          'Fixed holdco debt description — was incorrectly showing "10%/yr" when it actually splits the remaining balance evenly over remaining years.',
          'Unified all debt countdown labels to "Xyr left" across every screen (Capital tab, cash flow waterfall, drilldown, game over).',
          'Added Holdco Loan row to the manual\'s debt table — it was previously missing.',
          'Game over waterfall now says "Bank Debt (Holdco + Opco)" to clarify what\'s included.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Equity Raise Clarity',
    sections: [
      {
        heading: 'UX Improvement',
        items: [
          'Equity raises now clearly explain the 51% ownership floor — you\'ll see your max raise amount and a warning when you\'re at the limit.',
          'The Issue Equity button is now properly disabled when a raise would breach the floor, instead of silently failing.',
          'Updated the manual to document the ownership floor rule.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Challenger Mode Fix',
    sections: [
      {
        heading: 'Bug Fix',
        items: [
          'Fixed a bug where challenge scores from players on the same WiFi network would silently fail to submit. All players on shared networks can now submit their scores reliably.',
          'Score submission now retries automatically if the server is temporarily unavailable, and a manual Retry button is shown if all retries fail.',
        ],
      },
    ],
  },
  {
    date: 'February 19, 2025',
    title: 'Integrated Platform Exit Valuation Fix',
    sections: [
      {
        heading: 'Balance Fix',
        items: [
          'Fixed a bug where a star performer inside an integrated platform could sell for more individually than as part of a platform sale. The integrated platform premium (from forging) now stacks on top of the earned premium cap instead of competing with it — so forging a platform always adds its full multiple expansion benefit.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Shared Services Description Accuracy',
    sections: [
      {
        heading: 'UI Fix',
        items: [
          'Fixed shared service effect descriptions to accurately reflect what each service does mechanically. Finance, Recruiting, Procurement, and Technology all defend margins — this was happening in-game but not shown in descriptions.',
          'Removed misleading "reinvestment efficiency" language from Technology & Systems — the actual effect is organic growth +0.5% and margin defense.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Merge Staging & Multiple Transparency',
    sections: [
      {
        heading: 'Balance',
        items: [
          'Merging two standalone companies now creates a Scale 2 platform (was Scale 1). Merges are now more impactful than simply designating a platform — reflecting the greater complexity of combining two businesses.',
          'Platform exit premium now caps at Scale 5 (+1.0x max) to prevent runaway values from chain merges.',
        ],
      },
      {
        heading: 'UI',
        items: [
          'The merge confirmation preview now shows the blended acquisition multiple of both companies, so you can see the implied valuation before committing.',
          'Fixed incorrect merge cost in Roll-Up Guide (was "10% of combined EBITDA", now correctly shows "15% of smaller business EBITDA").',
          'Fixed Scale 3 multiple expansion bonus in Roll-Up Guide (was +0.9x, now correctly shows +1.0x).',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Covenant Breach Fix: Sell-All Death Spiral',
    sections: [
      {
        heading: 'Balance Fix',
        items: [
          'Selling your last business with holdco debt no longer traps you in permanent covenant breach. If you have enough cash to cover your debt, you enter Covenant Watch instead — you can still make all-cash acquisitions to rebuild your portfolio.',
          'Updated the game manual to explain the zero-EBITDA solvency check and recovery path.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Challenge Scoreboard Persists on Refresh',
    sections: [
      {
        heading: 'Fix',
        items: [
          'Fixed a bug where refreshing the browser after finishing a challenge game would hide the scoreboard — challenge status now persists across page reloads.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Challenge Mode Fixes & Persistent Scoreboard',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Challenge difficulty and duration now apply correctly to all players — previously recipients always got Easy mode regardless of the creator\'s settings.',
          'Seeded RNG fully wired up — all players now get identical starting businesses, market events, organic growth, turnaround outcomes, and deal flow. Every source of randomness is now deterministic from the shared seed.',
          'Fixed 13 remaining unseeded random calls in player-action handlers (sell, improve, acquire, source deals) — outcomes are now consistent across players.',
        ],
      },
      {
        heading: 'New',
        items: [
          'Persistent Scoreboard Link — bookmark or share a link to your challenge results. Come back anytime within 30 days to check scores, no need to keep the tab open.',
          'Scoreboard results now kept for 30 days (previously 7).',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Cash Forecast Accuracy',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Year-End Forecast now accounts for seller note principal, MA sourcing costs, turnaround costs, and earnout payments — previously only holdco P&I and bank debt P&I were included, making the projection consistently too optimistic.',
          'Fixed holdco interest being double-counted in the forecast (subtracted twice).',
          'Net FCF and FCF/Share drilldowns now use correct holdco loan balance instead of total debt for interest calculations.',
          'Tax shield calculations now include the distress interest penalty across all views.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Live Challenge Scoreboard',
    sections: [
      {
        heading: 'New',
        items: [
          'Live Challenge Scoreboard — when you finish a challenge, your result auto-submits to a shared scoreboard. See who has finished (scores stay hidden) and wait for the big reveal.',
          'Host Reveal — the challenge creator controls when scores are unveiled. Hit "Reveal Scores" for the dramatic moment.',
          'Automatic fallback — if the server is unreachable, you\'ll seamlessly fall back to manual result code comparison.',
        ],
      },
    ],
  },
  {
    date: 'February 18, 2025',
    title: 'Challenge Friends Mode',
    sections: [
      {
        heading: 'New',
        items: [
          'Challenge Friends — share a link so friends play the same seed with identical deals, events, and market conditions. Compare results side-by-side when everyone finishes.',
          'Seeded deterministic RNG — every game now has a unique seed. Same seed guarantees identical game conditions for fair competition.',
          'Result comparison — paste up to 3 opponent result codes to see who built the best holdco on the same seed.',
          'Create challenges from the intro screen — generate and share a challenge link, then jump straight into the game.',
          'Challenge mode banner — see a persistent indicator during gameplay when playing a challenge, with a "Copy Link" button to easily share the challenge URL with friends mid-game.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: 'Next Year Cash Forecast',
    sections: [
      {
        heading: 'New',
        items: [
          'Added a "Next Year Forecast" summary card above the End Year button during the Allocate phase — see your current cash, estimated FCF, debt service, and projected year-end cash at a glance without opening the End Year confirmation.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: 'Cash Flow & Restart Fixes',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Fixed false bankruptcy on game restart — starting a new game after a bankruptcy no longer carries over the old bankrupt status.',
          'Cash flow estimates in the Collection phase are now much more accurate — turnaround costs, cash conversion bonuses, and earn-out expirations are now properly reflected in projections.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: '4 New Choice-Based Events',
    sections: [
      {
        heading: 'New Events',
        items: [
          'Key-Man Risk — your star operator gets poached. Pay golden handcuffs (15% EBITDA, 55% chance they stay), invest in a succession plan (quality restores after 2 years), or accept the quality hit.',
          'Earn-Out Dispute — when a business underperforms its earn-out targets, the seller comes knocking. Settle at 50%, fight in court (70% win chance), or renegotiate to 55%.',
          'Supplier Pricing Power Shift — a key supplier raises prices, compressing margins by 3ppt. Absorb the hit (recover 2ppt), switch suppliers (full recovery but -5% revenue), or vertically integrate (+1ppt bonus, requires 2+ same-sector businesses).',
          'Industry Consolidation Boom — a sector heats up with +20% deal price premiums. If you own 2+ businesses in the booming sector, you get access to an exclusive tuck-in deal at normal pricing.',
        ],
      },
      {
        heading: 'Fixes',
        items: [
          'Fixed bolt-on bank debt not being deducted from sale proceeds — selling platforms with leveraged bolt-ons now correctly accounts for all outstanding debt.',
          'Sold businesses now properly zero out earn-out obligations.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: 'Dashboard Stats Fix',
    sections: [
      {
        heading: 'Fix',
        items: [
          'Fixed a bug where refreshing the browser would momentarily zero out all dashboard stats (EBITDA, Net FCF, ROIC, ROIIC, etc.) before restoring them.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: 'Turnaround UI Redesign',
    sections: [
      {
        heading: 'UX Overhaul',
        items: [
          'Turnaround tier unlock and upgrade moved to the Shared Services tab — an amber-themed card alongside M&A Infrastructure, so all capability investments live in one place.',
          'Start turnarounds directly from business cards — each eligible business now shows a "Turnaround" button that opens a dedicated program selection modal.',
          'Active turnaround progress badges appear on each business card, showing program name, quality target, and a progress bar.',
          'Collapsible "Active Turnarounds" summary card at the top of the Portfolio tab gives you a quick portfolio-wide view without the clutter.',
          'Portfolio tab is significantly decluttered — turnaround numbers only appear where they\'re relevant.',
        ],
      },
    ],
  },
  {
    date: 'February 17, 2025',
    title: 'Leverage & Debt Display Fixes',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Fixed holdco name from a previous game bleeding into the inter-year chronicle card when starting a new game.',
          'Leverage modal now correctly breaks out Holdco Loan vs Opco Bank Debt instead of lumping all bank debt under one misleading label.',
          'Debt totals in the Leverage modal now include tuck-in (integrated) business obligations — previously only counted standalone businesses.',
          'Cash headroom calculation now accounts for all debt types including seller notes, preventing inflated headroom numbers.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Better Cash Projections',
    sections: [
      {
        heading: 'UX Improvement',
        items: [
          'Year-end cash projections now include estimated net free cash flow from your portfolio — no longer shows misleadingly negative numbers when you have profitable businesses.',
          'Covenant headroom modal and Allocate Phase both show projected yr-end cash that accounts for business FCF minus taxes, interest, and shared services.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Rollover Equity',
    sections: [
      {
        heading: 'New Deal Structure',
        items: [
          'Rollover Equity — the most common PE acquisition structure in the lower-middle-market. The seller reinvests ~25% as equity, reducing your cash outlay and keeping them aligned.',
          'Standard mode: 65% cash / 25% rollover / 10% seller note. Quick mode: 70% / 20% / 10%. Both include growth and margin bonuses from an aligned seller.',
          'Requires M&A Sourcing Tier 2+ and Quality 3+. Not available for distressed sellers or burnt-out operators.',
          'At exit, seller receives their rollover share of net proceeds. Merging two businesses with different rollover creates a weighted average.',
          'Game-end FEV correctly deducts rollover claims from portfolio value. MOIC uses gross proceeds — measures deal quality, not ownership structure.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Bug Fixes & Action Feedback',
    sections: [
      {
        heading: 'Fixes',
        items: [
          'Fixed holdco loan state (balance, rate, rounds remaining) not persisting across page refreshes — loan payments could silently stop after reloading.',
          'Merge, improvement, and platform integration actions now show specific error toasts when they fail instead of silently doing nothing.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Financial Crisis Event',
    sections: [
      {
        heading: 'New Global Event',
        items: [
          'Financial Crisis (~2% probability) — a rare, devastating event modeled after the 2008 GFC. Five simultaneous effects: exit multiples -1.0x, interest rate +2%, existing bank debt rates +1.5%, credit tightening for 2 rounds, and 3-4 distressed deals at 30-50% off.',
          'Distressed deals bypass the normal pipeline cap — the crisis floods the market with fire-sale opportunities for cash-rich allocators.',
          'The ultimate "did you keep powder dry?" test. Devastating for leveraged players, but a gift for disciplined capital allocators.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Balance Tuning: Difficulty & Shared Services',
    sections: [
      {
        heading: 'Balance Changes',
        items: [
          'Easy mode leaderboard multiplier reduced from 1.0x to 0.9x — the capital advantage now carries a cost on the overall leaderboard. Hard mode keeps its 1.35x reward.',
          'Shared services costs increased ~18% across the board — unlocking shared services is no longer a trivial decision. The effects remain unchanged.',
          'API multiplier for Normal mode fixed to 1.35x (was incorrectly 1.15x server-side).',
        ],
      },
      {
        heading: 'Grandfathering',
        items: [
          'Existing leaderboard entries keep their original multiplier. Only new submissions use the updated values.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Management Buyout Event',
    sections: [
      {
        heading: 'New Event',
        items: [
          'Management Buyout Proposal — your CEO may offer to buy the business at 85-90% of fair value. Accept for instant liquidity, or decline and risk the CEO leaving (quality -1) or staying resentful (-2% growth).',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Balance & Polish Update',
    sections: [
      {
        heading: 'Exit Valuation',
        items: [
          'Aggregate premium cap — total positive exit premiums now capped at the higher of 10x or 1.5x the base multiple. Prevents runaway valuations on stacked portfolios.',
          'Contested deal heat range tightened from 1.30-1.50x to 1.20-1.35x — still a meaningful auction premium, but less punishing.',
        ],
      },
      {
        heading: 'Deal Flow',
        items: [
          'Credit tightening now reduces deal heat by 1 tier — fewer competing buyers when bank financing is frozen.',
          'Earn-outs now expire after 4 years. Unpaid earn-outs are removed automatically, and a countdown shows on each business card.',
          '3 new platform recipes: B2B Back-Office Platform, Commercial RE Platform, Full-Service Dining Group (38 total, up from 35).',
        ],
      },
      {
        heading: 'Turnarounds',
        items: [
          'Scaled turnaround failure rates — bigger quality jumps now carry real risk. T3 programs can fail 10-15% of the time instead of a flat 5%.',
          'Healthcare and Wealth Management sectors now have a Q4 quality ceiling, joining SaaS and Industrial.',
        ],
      },
      {
        heading: 'Quality of Life',
        items: [
          'Turnaround programs now have descriptive names (Operational Cleanup, Full Restructuring, 100-Day Blitz, etc.).',
          'Platform sale bonus increased from 0.5x to 0.8x — selling a complete platform is now properly rewarded.',
          'User Manual corrections: leaderboard multiplier, quality ceilings, wind-down references cleaned up.',
        ],
      },
      {
        heading: 'By the Numbers',
        items: [
          '694 automated tests (up from 679)',
          '128 display-proofreader checks ensuring every number in the UI matches the engine',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Scoring Rebalance',
    sections: [
      {
        heading: 'Balance Changes',
        items: [
          'Hard mode leaderboard multiplier increased from 1.15x to 1.35x — better rewards the 4x capital disadvantage.',
          'FCF/Share Growth target raised from 300% to 400% (Standard) and 150% to 200% (Quick) — now requires real margin improvement, not just portfolio building.',
          'Quick Play ROIC target lowered from 25% to 20% — accounts for half the compounding runway.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'User Manual on Start Screen',
    sections: [
      {
        heading: 'Quality of Life',
        items: [
          'Added a User Manual link to the start screen — browse all game mechanics before starting a new run.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Cleaner Allocate Screen',
    sections: [
      {
        heading: 'UI Cleanup',
        items: [
          'Moved leverage warning banners and covenant proximity gauge into the Leverage drilldown modal — tap the Leverage metric card to see all debt details, warnings, and covenant status in one place.',
          'Allocate phase is now less cluttered with more room for portfolio management.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Covenant Proximity Warnings',
    sections: [
      {
        heading: 'Financial Visibility',
        items: [
          'New leverage gauge bar during Capital Allocation — see exactly how close you are to the 4.5x covenant breach threshold before spending cash.',
          'Cash headroom indicator shows how much you can safely spend before breaching covenants.',
          'Next-year debt service estimate (holdco + bank debt P&I) visible at a glance.',
          'End Year confirmation now includes a Year-End Forecast with leverage, debt service, and projected cash — with warnings if cash may go negative or you\'re near breach.',
        ],
      },
    ],
  },
  {
    date: 'February 16, 2025',
    title: 'Bankruptcy Detection Overhaul',
    sections: [
      {
        heading: 'Tighter Post-Restructuring Rules',
        items: [
          'Post-restructuring covenant breaches now accumulate — exiting breach no longer resets the counter. Any 2 breach years (even non-consecutive) after restructuring triggers bankruptcy.',
          'New insolvency check: if your equity value is completely wiped out after restructuring, the game ends immediately.',
          'Empty portfolio insolvency: no active businesses + no cash after restructuring = automatic dissolution.',
          'Breach description and User Manual updated to explain cumulative post-restructuring rules.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'Credit Tightening Balance',
    sections: [
      {
        heading: 'Game Balance',
        items: [
          'Credit tightening now lasts 1 round in Quick Play (10-year) games instead of 2 — a full credit freeze was too punishing for shorter games.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'Platform Sale Celebration',
    sections: [
      {
        heading: 'Exit Feedback',
        items: [
          'Selling an integrated platform now triggers a celebration overlay when MOIC is 1.5x or higher — same "Solid / Great / Incredible Exit" fanfare as regular business sales.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'M&A Infrastructure Copy Update',
    sections: [
      {
        heading: 'Clearer M&A Descriptions',
        items: [
          'M&A Infrastructure descriptions now highlight acquisition capacity unlocks alongside deal sourcing — no longer misleadingly sourcing-only.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'Integration Outcome Labels',
    sections: [
      {
        heading: 'Clearer Integration Feedback',
        items: [
          'Integration outcomes reworked — "Seamless," "Rocky," and "Troubled" replace the old binary pass/fail labels.',
          'Rocky integrations (partial outcomes) now surface with an amber notification card and toast — no longer invisible.',
          'Troubled integrations use the new label instead of the misleading "Integration Failed" text.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'Contested Deal Notification Fix',
    sections: [
      {
        heading: 'Clearer Outbid Feedback',
        items: [
          'Fixed conflicting notifications when outbid on a contested deal. You\'ll now see a clear red "Outbid" toast instead of a false "Acquired" success message.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'Platform Integrity Fix',
    sections: [
      {
        heading: 'Integrated Platforms Now Stay Tight',
        items: [
          'Merging two businesses no longer breaks their Integrated Platform membership. The merged company inherits platform bonuses and stays in the constituent list.',
          'New: Add businesses to existing platforms post-forge. Acquired a new MSP after forging your platform? You can now integrate it directly from the platform card.',
          'Platform dissolution now triggers properly after merges if sub-type diversity drops below the recipe minimum.',
          'Fixed orphaned platforms that couldn\'t be sold after all members were merged away.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'M&A Sourcing Clarity',
    sections: [
      {
        heading: 'Acquisition Capacity Now Visible',
        items: [
          'M&A Sourcing tier effects now show how many acquisitions you can attempt per year (Tier 1: 3/year, Tier 2+: 4/year, baseline: 2/year).',
          'User Manual updated with acquisition capacity per tier and baseline note.',
        ],
      },
    ],
  },
  {
    date: 'February 15, 2025',
    title: 'The "No More Free Lunches" Update',
    sections: [
      {
        heading: 'Restructuring Has Teeth Now',
        items: [
          '-20% FEV Penalty — Entering restructuring permanently reduces your final Founder Equity Value by 20%. Shows up on Game Over and leaderboard with an (R) badge.',
          'You must actually fix the problem — Must resolve the breach (get ND/E below 4.5x) before you can proceed. No more hand-waving.',
          'One-time lifeline, for real — If you\'ve already restructured and breach again, it\'s game over. The infinite restructuring loop is closed.',
        ],
      },
      {
        heading: 'Bank Debt Overhaul',
        items: [
          'Per-business bank debt — Bank debt is now tracked at the individual business level, not as a vague holdco pool.',
          'Pay down bank debt voluntarily — New option in the Capital tab lets you pay down bank debt on any specific business.',
          'Proper amortization — Bank debt now amortizes principal + interest correctly. The old interest-only exploit is gone.',
        ],
      },
      {
        heading: 'Wind Down Removed',
        items: [
          'Removed the Wind Down action entirely. Selling is strictly better in every scenario — EBITDA floors at 30%, exit multiples floor at 2.0x.',
        ],
      },
      {
        heading: 'Accuracy & Polish',
        items: [
          'Scoring table fixed — Manual now matches the actual engine scoring breakdown.',
          'Tuck-in discount corrected — Now shows 5-25% based on quality (was incorrectly showing flat 10%).',
          'Equity raise description corrected — Removed incorrect "Maximum 3 raises" language.',
          'Leaderboard FEV consistency — Adjusted FEV now displays consistently across all 6 tabs.',
          'Equity issuance feedback — 51% ownership floor now shows a clear warning instead of silent failure.',
          'Restructuring guards — Can no longer acquire businesses or raise equity while in active restructuring.',
        ],
      },
      {
        heading: 'By the Numbers',
        items: [
          '641 automated tests (up from 529)',
          '93 display-proofreader checks ensuring every number in the UI matches the engine',
        ],
      },
    ],
  },
  {
    date: 'February 14, 2025',
    title: 'The "Everything" Update',
    sections: [
      {
        heading: 'New: Integrated Platforms',
        items: [
          '35 platform recipes across all 15 sectors, modeled after real PE platforms.',
          '6 cross-sector recipes for ambitious builders: Financial Services, Tech-Enabled Services, Property Services, and more.',
          'Forge bonuses are permanent: +3-5ppt margin, +1-4% growth, +1-2x exit multiple expansion, and 15-25% recession resistance.',
          'Sell entire platforms at once with a +0.5x multiple bonus per constituent business.',
          'Thresholds scale by mode — Quick Play and Normal mode have lower EBITDA requirements.',
        ],
      },
      {
        heading: 'New: Turnaround Programs',
        items: [
          '3-tier unlock system: Portfolio Operations → Transformation Office → Interim Management.',
          '7 programs ranging from modest Q1→Q2 fixes to ambitious Q1→Q4 transformations.',
          'Real PE mechanics: 60-73% success rates, 22-35% partial outcomes, duration scaling by game mode.',
          'Portfolio fatigue — running 4+ turnarounds simultaneously costs -10ppt success rate.',
          'Exit premium — businesses that improve 2+ quality tiers earn a +0.25x exit multiple bonus.',
        ],
      },
      {
        heading: 'New: 6-Tab Leaderboard',
        items: [
          '6 tabs: Overall (adjusted FEV), Hard/20yr, Hard/10yr, Easy/20yr, Easy/10yr, and Distributions.',
          'Ghost row shows where your current run would land before you finish.',
          '500 entries stored, 50 displayed per tab.',
          'Fair comparison — mode-specific tabs use raw FEV; Overall tab applies difficulty multipliers.',
        ],
      },
      {
        heading: 'New: In-Game Manual',
        items: [
          '15 tabbed sections covering every system in the game.',
          'Searchable with sidebar navigation and prev/next buttons.',
          'Book icon in the game header — always one click away.',
        ],
      },
      {
        heading: 'Deal Flow UX Overhaul',
        items: [
          'Cash impact preview — every deal structure card shows color-coded "Cash After" so you know the impact instantly.',
          'Review unaffordable deals — can\'t afford it? You can still click "Review" to see structures.',
          'Inline equity raise — raise capital directly inside the deal modal without backing out.',
        ],
      },
      {
        heading: 'Mobile: Actually Playable Now',
        items: [
          '44px minimum touch targets everywhere — no more fat-finger misclicks.',
          'Responsive layouts — metrics stack into 2-col grids, modals resize properly, text scales.',
          'iOS zoom fix — inputs use 16px base font so Safari stops auto-zooming.',
          '~60 issues fixed across 17 files.',
        ],
      },
      {
        heading: 'Equity System Redesign',
        items: [
          'Escalating dilution — each raise discounts your share price by 10% more.',
          'Raise/buyback cooldown — 2-year gap required between raises and buybacks.',
          'No hard cap — the math punishes serial raises naturally. The 51% ownership floor is your natural limit.',
        ],
      },
      {
        heading: 'Balance & Exploit Closures',
        items: [
          'Last-round buying exploit closed — new seasoning multiplier scales exit premiums by hold time.',
          'Buyback arbitrage closed — pricing now uses full exit valuation.',
          'Quality valuation arbitrage closed — portfolio valuation now applies quality adjustments.',
          'Day-1 multiple expansion closed — acquisition size tier premiums netted out of exit valuation.',
          'Improvement cost floor — $200K minimum, plus quality-scaled multiplier.',
          'Scoring rebalanced — new "Value Creation" category (20pts). All categories rescaled.',
          'Sector data validated — 6 sub-sector overlaps resolved, 7 new sub-types added.',
        ],
      },
      {
        heading: 'Bug Fixes',
        items: [
          'EBITDA column on Game Over screen shows actual EBITDA instead of exit price for sold businesses.',
          'Equity issuance rounding fixed. DSCR calculation no longer includes earn-outs.',
          'Holdco interest display now includes distress penalty. Tax calculation now deducts M&A sourcing costs.',
          'Tuck-in earn-outs now actually get paid (previously skipped in the debt loop).',
          'Platform tuck-ins now work for forged integrated platforms.',
        ],
      },
      {
        heading: 'By the Numbers',
        items: [
          '529 automated tests (up from 347).',
          '16 development sessions. 5 save format migrations (v14 → v18).',
          'Tested across all 4 game modes with automated playtesting swarms.',
        ],
      },
    ],
  },
];

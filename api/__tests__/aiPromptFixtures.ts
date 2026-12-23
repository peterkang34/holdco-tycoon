/** Realistic inputs for the AI prompt tests. */
import type { GameState, PlaybookData } from '../../src/engine/types';
import { createComplexPortfolioState, createPEFundState } from '../../src/engine/__tests__/helpers';

export function makePlaybook({ pe = false } = {}): PlaybookData {
  return {
    version: 1,
    generatedAt: '2026-01-01T00:00:00.000Z',
    thesis: {
      archetype: 'turnaround_specialist', holdcoName: "O'Brien & Sons Holdings", grade: 'B', score: 72,
      fev: 1234567, adjustedFev: 1234567, difficulty: 'normal', duration: 'standard', seed: 1,
      sophisticationScore: 50, sectorFocus: ['homeServices', 'saas'], isFundManager: pe, isBankrupt: false,
      totalRounds: pe ? 10 : 20,
      ...(pe ? { fundName: 'Granite Peak Capital Fund III', carryEarned: 21000 } : {}),
    },
    sectors: {
      endingSectorIds: ['homeServices', 'saas'], allTimeSectorIds: ['homeServices', 'saas', 'restaurant'],
      endingSubTypes: [], businessesPerSector: {}, platformSectors: [],
    },
    capital: {
      dealStructureTypes: {}, peakLeverage: 4.7, endingLeverage: 1.5, peakDistressLevel: 'elevated',
      totalDistributions: 5250, totalBuybacks: 0, equityRaisesUsed: 0, rolloverEquityCount: 2,
      hasRestructured: true, antiPatterns: [], holdcoLoanUsed: false, sellerNotePercentage: 0, avgMultiplePaid: 5.3,
    },
    portfolio: {
      totalAcquisitions: 12, totalSells: 7, activeCount: 5, peakActiveCount: 9, platformsForged: 2,
      platformCount: 1, endingConstruction: {}, tuckInCount: 3, neverSoldCount: 5, avgHoldYears: 8.4,
      avgAcquisitionQuality: 3.5, ownershipPercentage: 1,
    },
    operations: {
      turnaroundsStarted: 3, turnaroundsSucceeded: 2, turnaroundsFailed: 1, sharedServicesActive: 2,
      maSourcingTier: 1, sourceDealUses: 0, proactiveOutreachUses: 0, smbBrokerUses: 0, recessionAcquisitionCount: 2,
    },
    exits: {
      exitedBusinesses: Array.from({ length: 7 }, (_, i) => ({
        name: `Miller's HVAC #${i + 1} (Ohio)`, sector: 'homeServices',
        acquisitionPrice: 1000, exitPrice: 2500, holdYears: i + 1, moic: 1.234 + i,
      })),
      totalExitProceeds: 48250, blendedMultiple: 5.5, portfolioMoic: 3.42,
    },
    performance: {
      metricsTimeline: [], totalInvestedCapital: 20000, totalShareholderReturn: 1239817, roiic: 0.2, fcfConversionRate: 0.85,
      scoreBreakdown: { valueCreation: 14, fcfShareGrowth: 12, portfolioRoic: 10, capitalDeployment: 12, balanceSheetHealth: 12, strategicDiscipline: 12 },
    },
    ...(pe ? {
      peFund: {
        grossMoic: 2.31, netIrr: 0.1834, dpi: 1.2, tvpi: 1.5, rvpi: 0.3, carryEarned: 21000, managementFees: 20000,
        lpSatisfaction: 75, hurdleClearance: true, irrMultiplier: 1, totalFundSize: 100000, totalLpDistributions: 120000,
        peScoreBreakdown: { returnGeneration: 20, capitalEfficiency: 15, valueCreation: 12, deployment: 10, riskManagement: 12, lpSatisfaction: 8 },
      },
    } : {}),
    realityCheck: { gameToRealityGaps: [] },
  };
}

/** A busy year: the actions summary runs past the endpoint's 200-char cap, as it does in real games. */
const busyYear = [
  { type: 'acquire', round: 5, details: { businessName: 'Apex Plumbing & Drain', sector: 'homeServices', cost: 4200 } },
  { type: 'acquire_tuck_in', round: 5, details: { businessName: "Miller's HVAC (Ohio)", sector: 'homeServices', cost: 1800 } },
  { type: 'sell', round: 5, details: { businessName: 'Riverside Diner', moic: 2.345 } },
  { type: 'improve', round: 5, details: { improvementType: 'management_professionalization' } },
  { type: 'pay_debt', round: 5, details: { amount: 900 } },
  { type: 'distribute', round: 5, details: { amount: 500 } },
] as unknown as GameState['actionsThisRound'];

export const chronicleStates = {
  holdco: () => createComplexPortfolioState({ actionsThisRound: busyYear }),
  familyOffice: () => createComplexPortfolioState({
    actionsThisRound: busyYear,
    isFamilyOfficeMode: true,
    familyOfficeState: { foStartingCash: 250000, philanthropyDeduction: 83000 } as GameState['familyOfficeState'],
  }),
  peFund: () => createPEFundState({ actionsThisRound: busyYear }),
  emptyPeFund: () => createPEFundState({ businesses: [], round: 1, totalCapitalDeployed: 0, lpDistributions: 0 }),
};

/** Shape built by ScenarioBuilderTab's draftAI(). */
export const scenarioSummary = {
  name: 'Search Fund: The First Deal (2026 Edition)',
  difficulty: 'normal',
  durationYears: 7,
  isPE: true,
  sectors: ['Real Estate & Infrastructure', 'Industrial / Manufacturing', 'Restaurants & Food Service'],
  interestRatePct: 11,
  startingBusinesses: ['Q3 Physician Group / Multi-Specialty Practice, $1.2M EBITDA', 'Q4 Contract Manufacturing / CNC Machining, $0.8M EBITDA'],
  forcedEvents: ['global_credit_tightening in year 2', 'sector_consolidation_boom in year 4'],
  rankingMetric: 'cashOnCash',
};

/** game_history overrides for a PE game as saved by game-history/save and leaderboard/submit. */
export const peGameRow = {
  holdco_name: 'Granite Peak Capital',
  score: 78,
  grade: 'A',
  enterprise_value: 212345,
  founder_equity_value: 198765,
  business_count: 6,
  has_restructured: true,
  strategy: {
    isFundManager: true, grossMoic: 2.3148275, netIrr: 0.18342, carryEarned: 21000, lpSatisfaction: 82,
    totalAcquisitions: 9, totalSells: 6, platformsForged: 1, peakLeverage: 3.4,
  },
};

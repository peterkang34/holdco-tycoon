/**
 * Golden prompts for real client requests.
 *
 * The bodies here come from the real client code (aiGeneration.ts, chronicleContext.ts) or mirror
 * the shape its callers build, and the snapshots were recorded BEFORE the prompt input guards were
 * added. A diff means a guard is damaging legitimate input (e.g. promptStat's 12-char cap on
 * formatted money), not that the snapshot is stale — only update them for a deliberate prompt change.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.unmock('../_lib/rateLimit.js');
vi.mock('../_lib/adminAuth.js', () => ({ verifyAdminToken: vi.fn() }));

import { createChain, createGameHistoryRow, createMockReqRes } from './helpers.js';
import { captureFetch, type FetchCapture } from './aiPromptHelpers.js';
import {
  chronicleStates, makePlaybook, peGameRow, scenarioSummary,
} from './aiPromptFixtures.js';
import { verifyAdminToken } from '../_lib/adminAuth.js';
import { supabaseAdmin } from '../_lib/supabaseAdmin.js';
import thesisHandler from '../ai/generate-thesis.js';
import narrativeHandler from '../ai/generate-narrative.js';
import draftHandler from '../admin/scenario-challenges/draft-narrative.js';
import backfillHandler from '../admin/backfill-pe-debriefs.js';
import {
  generateAIThesis, generateBusinessUpdate, generateEventNarrative, generateYearChronicle,
} from '../../src/services/aiGeneration';
import { buildChronicleContext } from '../../src/services/chronicleContext';

let net: FetchCapture;
beforeEach(() => {
  net = captureFetch();
  vi.mocked(verifyAdminToken).mockResolvedValue(true as never);
});
afterEach(() => vi.unstubAllGlobals());

type Handler = typeof thesisHandler;

/** Run the client call, then feed the exact JSON it sent to the endpoint. */
async function promptFor(handler: Handler, send: () => Promise<unknown>): Promise<string> {
  await send();
  const { req, res, getResponse } = createMockReqRes({ method: 'POST', body: net.clientBody() });
  await handler(req, res);
  expect(getResponse().statusCode).toBe(200);
  return net.prompt();
}

describe('real client requests produce unchanged prompts', () => {
  it('thesis: holdco run with exits and every observation', async () => {
    expect(await promptFor(thesisHandler, () => generateAIThesis(makePlaybook()))).toMatchSnapshot();
  });

  it('thesis: PE fund', async () => {
    expect(await promptFor(thesisHandler, () => generateAIThesis(makePlaybook({ pe: true })))).toMatchSnapshot();
  });

  it('narrative: event', async () => {
    expect(await promptFor(narrativeHandler, () => generateEventNarrative(
      'portfolio_client_signs', 'Revenue +12% at Apex Plumbing & Drain', undefined,
      'Apex Plumbing & Drain', 'Home Services', "O'Brien Holdings",
      ['Apex Plumbing & Drain', "Miller's HVAC (Ohio)"],
    ))).toMatchSnapshot();
  });

  it('narrative: business update', async () => {
    expect(await promptFor(narrativeHandler, () => generateBusinessUpdate(
      'Apex Plumbing & Drain', 'Home Services', 'Physician Group / Multi-Specialty Practice', 5,
      '+142% since acquisition', 4, 'global_credit_tightening',
      'operating_playbook, management_professionalization, recurring_revenue_conversion',
      true, 3, '+88% since acquisition', '-2.4 ppt since acquisition (now 21%)',
    ))).toMatchSnapshot();
  });

  it.each(Object.keys(chronicleStates) as Array<keyof typeof chronicleStates>)(
    'narrative: year chronicle (%s)',
    async (mode) => {
      const context = buildChronicleContext(chronicleStates[mode]());
      expect(await promptFor(narrativeHandler, () => generateYearChronicle(context))).toMatchSnapshot();
    },
  );

  it.each(['holdco', 'familyOffice', 'peFund'] as const)(
    'narrative: a busy year reaches the prompt in full (%s)',
    async (mode) => {
      const context = buildChronicleContext(chronicleStates[mode]());
      expect(context.actions!.length).toBeGreaterThan(200);
      expect(context.actions).toMatch(/Distributed \$500k to owners\.$/);
      expect(await promptFor(narrativeHandler, () => generateYearChronicle(context))).toContain(context.actions);
    },
  );

  it('admin scenario draft: filled in and blank', async () => {
    for (const body of [scenarioSummary, { name: 'New Scenario', difficulty: 'easy', durationYears: 20, isPE: false, sectors: [], startingBusinesses: [], forcedEvents: [], rankingMetric: 'fev' }, {}]) {
      const { req, res } = createMockReqRes({ method: 'POST', body });
      await draftHandler(req, res);
      expect(net.prompt()).toMatchSnapshot();
    }
  });

  it('admin PE backfill: saved game', async () => {
    vi.mocked(supabaseAdmin!.from).mockReturnValue(
      createChain({ data: [createGameHistoryRow(peGameRow)], error: null }) as never,
    );
    const { req, res } = createMockReqRes({ method: 'POST', body: { limit: 1 } });
    await backfillHandler(req, res);
    expect(net.prompt()).toMatchSnapshot();
  });
});

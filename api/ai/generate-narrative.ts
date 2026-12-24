import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sanitizeString } from '../_lib/rateLimit.js';
import { validateAIRequest, callAnthropic, promptList, promptNum } from '../_lib/ai.js';

type NarrativeType = 'event' | 'business_update' | 'year_chronicle';

interface NarrativeRequest {
  type: NarrativeType;
  context: Record<string, unknown>;
}

/** Context fields the client sends as numbers. Everything else is text or a boolean flag. */
const NUMERIC_CONTEXT_KEYS = new Set([
  'year', 'portfolioCount', 'platformCount', 'totalBoltOns', 'yearsOwned', 'quality', 'boltOnCount',
]);

const DEFAULT_TEXT_LIMIT = 200;
/**
 * A year with several deals, sales and improvements describes itself in up to about 1,000 characters.
 * At 200, the end of the list (debt paydown, distributions, buybacks) never reached the prompt.
 */
const ACTIONS_TEXT_LIMIT = 1000;

/**
 * Copy the client context, keeping only shapes that are safe to interpolate: numbers, booleans and
 * sanitized text. Text keeps a 200-char cap (not promptStat's 12) because money strings and tone
 * guidance are legitimately long, and the year's action list gets a longer one. Objects and arrays are dropped, except
 * allBusinessNames, the one list the client sends.
 */
function sanitizeContext(raw: Record<string, unknown>): Record<string, unknown> {
  const context: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (NUMERIC_CONTEXT_KEYS.has(key)) context[key] = promptNum(value);
    else if (key === 'allBusinessNames') context[key] = promptList(value, 30, 100);
    else if (typeof value === 'string') {
      context[key] = sanitizeString(value, key === 'actions' ? ACTIONS_TEXT_LIMIT : DEFAULT_TEXT_LIMIT);
    }
    else if (typeof value === 'number' || typeof value === 'boolean') context[key] = value;
  }
  return context;
}

function buildEventPrompt(context: Record<string, unknown>): string {
  const holdcoName = context.holdcoName || 'the holding company';
  const affectedBiz = context.affectedBusinessName;
  const affectedSector = context.affectedSector;
  const allBizNames = context.allBusinessNames as string[] | undefined;

  let portfolioContext = `HOLDING COMPANY: ${holdcoName}`;
  if (affectedBiz) {
    portfolioContext += `\nAFFECTED BUSINESS: ${affectedBiz}${affectedSector ? ` (${affectedSector})` : ''}`;
  }
  if (allBizNames && allBizNames.length > 0) {
    portfolioContext += `\nPORTFOLIO: ${allBizNames.join(', ')}`;
  }

  const modeInstruction = context.isFundManagerMode
    ? 'The player runs a PE fund managing third-party capital. Use PE vocabulary naturally.'
    : 'The player runs a holdco (not a PE fund) — never call it a "private equity firm".';
  return `You are a financial journalist writing a brief, dramatic narrative for a ${context.isFundManagerMode ? 'private equity fund' : 'holding company'} simulation game. ${modeInstruction} Write 2-3 sentences that bring this economic event to life with specific details and human impact.

EVENT: ${context.eventType}
EFFECT: ${context.effect}
${portfolioContext}

CRITICAL: Use the REAL company and holdco names provided above — do NOT invent fictional business names. ${affectedBiz ? `The story must be about ${affectedBiz}.` : 'Reference the actual portfolio companies.'} You may invent character names (people) for color but all business names must match the player's actual portfolio.

Write a vivid, present-tense narrative. Keep it under 50 words. Be dramatic but professional. Respond with just the narrative text, no quotes or labels.`;
}

function buildBusinessUpdatePrompt(context: Record<string, unknown>): string {
  const revenueChange = context.revenueChange ? `\nREVENUE CHANGE: ${context.revenueChange}` : '';
  const marginChange = context.marginChange ? `\nMARGIN CHANGE: ${context.marginChange}` : '';

  return `You are narrating the ongoing story of a business in a holding company's portfolio. Write a brief story beat about what happened this year.

BUSINESS: ${context.businessName}
SECTOR: ${context.sector}
SUBTYPE: ${context.subType}
YEAR IN PORTFOLIO: ${context.yearsOwned}
EBITDA CHANGE: ${context.ebitdaChange}${revenueChange}${marginChange}
QUALITY: ${context.quality}/5
RECENT EVENTS: ${context.recentEvents || 'None'}
IMPROVEMENTS MADE: ${context.improvements || 'None'}
IS PLATFORM: ${context.isPlatform ? 'Yes, with ' + context.boltOnCount + ' bolt-ons' : 'No'}

Write 2-3 sentences about what happened at this ${context.isFundManagerMode ? 'portfolio company' : 'business'} this year. Include a specific detail (a person, customer, project, challenge). If margins changed significantly, weave that into the narrative (e.g., cost pressures, efficiency gains). Make it feel like a real company story. Keep it under 60 words.${context.isFundManagerMode ? ' Use PE vocabulary: "value creation", "exit readiness", "multiple expansion", "add-on potential".' : ''} Respond with just the narrative text.`;
}

function buildYearChroniclePrompt(context: Record<string, unknown>): string {
  // Build strategic context section
  const strategicLines: string[] = [];
  if (context.platformCount && (context.platformCount as number) > 0) {
    strategicLines.push(`- Platforms: ${context.platformCount} (with ${context.totalBoltOns || 0} bolt-on acquisitions)`);
  }
  // avgQuality intentionally omitted — was producing unhelpful "portfolio quality of 4.0/5" mentions
  if (context.sectors) strategicLines.push(`- Sectors: ${context.sectors}`);
  if (context.sharedServices) strategicLines.push(`- Shared Services: ${context.sharedServices}`);
  if (context.fcfPerShare) strategicLines.push(`- FCF/Share: ${context.fcfPerShare}`);
  if (context.founderEquityValue) strategicLines.push(`- Founder Equity Value: ${context.founderEquityValue}`);
  else if (context.enterpriseValue) strategicLines.push(`- Enterprise Value: ${context.enterpriseValue}`);
  const strategicSection = strategicLines.length > 0 ? `\nSTRATEGIC POSITION:\n${strategicLines.join('\n')}` : '';

  return `You are writing the annual chronicle for a holding company in a business simulation. The player runs a holdco (not a PE fund). Be HONEST and balanced — acknowledge both progress and challenges.

HOLDCO NAME: ${context.holdcoName}
YEAR: ${context.year}

KEY FINANCIALS:
${context.totalRevenue ? `- Revenue: ${context.totalRevenue}${context.revenueGrowth ? ` [${context.revenueGrowth} YoY]` : ''}\n` : ''}- EBITDA: ${context.totalEbitda}${context.prevTotalEbitda ? ` (prior: ${context.prevTotalEbitda})` : ''}${context.ebitdaGrowth ? ` [${context.ebitdaGrowth} YoY]` : ''}
${context.avgMargin ? `- Avg EBITDA Margin: ${context.avgMargin}${context.marginChange ? ` [${context.marginChange} vs prior year]` : ''}\n` : ''}- Net Debt/EBITDA: ${context.leverage}
- FCF: ${context.fcf}
- Portfolio: ${context.portfolioCount} companies
${strategicSection}

THIS YEAR'S ACTIVITY:
${context.actions || 'Quiet year of organic growth'}

MARKET: ${context.marketConditions || 'Normal'}
${context.concerns ? `\nCONCERNS: ${context.concerns}` : ''}
${context.positives ? `\nBRIGHT SPOTS: ${context.positives}` : ''}

WRITING GUIDELINES:
- Write a BALANCED chronicle covering M&A activity, operational progress, AND financial health — not just cash and leverage
- Lead with the most significant development this year (acquisition, exit, organic growth milestone, strategic shift)
- Mention specific actions taken (acquisitions by name, improvements, platform building) when available
- Include financial context but don't let it dominate — one financial reference per chronicle is enough
- If financials are stressed, acknowledge it honestly but also note any strategic progress
- Tone should match overall trajectory, not just one metric
- Use ONLY the exact financial figures provided above — do NOT invent, calculate, or round your own numbers
- Do NOT mention portfolio quality ratings or scores
${context.narrativeToneGuidance ? `- VOICE/TONE: ${context.narrativeToneGuidance}` : ''}

Write 3-4 sentences in a shareholder letter style. Keep it under 80 words. Respond with just the narrative text.`;
}

function buildFamilyOfficeChroniclePrompt(context: Record<string, unknown>): string {
  // Build strategic context section
  const strategicLines: string[] = [];
  if (context.platformCount && (context.platformCount as number) > 0) {
    strategicLines.push(`- Platforms: ${context.platformCount} (with ${context.totalBoltOns || 0} bolt-on acquisitions)`);
  }
  if (context.sectors) strategicLines.push(`- Sectors: ${context.sectors}`);
  if (context.founderEquityValue) strategicLines.push(`- Founder Equity Value: ${context.founderEquityValue}`);
  const strategicSection = strategicLines.length > 0 ? `\nSTRATEGIC POSITION:\n${strategicLines.join('\n')}` : '';

  return `You are writing the annual chronicle for a family office — a generational wealth institution managing a permanent capital portfolio. This is NOT a startup holdco or PE fund. The tone should be contemplative, institutional, and legacy-focused — think stewardship, permanence, and generational wealth.

FAMILY OFFICE: ${context.holdcoName} Family Office
${context.foRound || `YEAR: ${context.year}`}

FAMILY OFFICE CONTEXT:
- Starting Capital: ${context.foStartingCash || 'N/A'}
- Philanthropy Committed: ${context.foPhilanthropyAmount || 'N/A'}
- Current MOIC: ${context.foCurrentMOIC || 'N/A'}

KEY FINANCIALS:
${context.totalRevenue ? `- Revenue: ${context.totalRevenue}${context.revenueGrowth ? ` [${context.revenueGrowth} YoY]` : ''}\n` : ''}- EBITDA: ${context.totalEbitda}${context.prevTotalEbitda ? ` (prior: ${context.prevTotalEbitda})` : ''}${context.ebitdaGrowth ? ` [${context.ebitdaGrowth} YoY]` : ''}
${context.avgMargin ? `- Avg EBITDA Margin: ${context.avgMargin}${context.marginChange ? ` [${context.marginChange} vs prior year]` : ''}\n` : ''}- Net Debt/EBITDA: ${context.leverage}
- FCF: ${context.fcf}
- Portfolio: ${context.portfolioCount} companies
${strategicSection}

THIS YEAR'S ACTIVITY:
${context.actions || 'A quiet year of stewardship and portfolio monitoring'}

MARKET: ${context.marketConditions || 'Normal'}
${context.concerns ? `\nCONCERNS: ${context.concerns}` : ''}
${context.positives ? `\nBRIGHT SPOTS: ${context.positives}` : ''}

WRITING GUIDELINES:
- Frame everything through the lens of institutional stewardship and generational permanence
- This is a family office deploying permanent capital — not a fund with a return deadline
- If the portfolio includes a pro sports franchise, reference it as a legacy/trophy asset
- Lead with the most significant development (acquisition, operational progress, strategic positioning)
- Mention specific actions taken (acquisitions by name, improvements) when available
- Include financial context but frame it around MOIC progression and capital deployment
- Use ONLY the exact financial figures provided above — do NOT invent, calculate, or round your own numbers
- Do NOT mention portfolio quality ratings or scores
${context.narrativeToneGuidance ? `- VOICE/TONE: ${context.narrativeToneGuidance}` : ''}

Write 3-4 sentences in a shareholder letter style befitting a family office annual review. Keep it under 80 words. Respond with just the narrative text.`;
}

function buildPEFundChroniclePrompt(context: Record<string, unknown>): string {
  const strategicLines: string[] = [];
  if (context.platformCount && (context.platformCount as number) > 0) {
    strategicLines.push(`- Platforms: ${context.platformCount} (with ${context.totalBoltOns || 0} add-on acquisitions)`);
  }
  if (context.sectors) strategicLines.push(`- Sectors: ${context.sectors}`);
  const strategicSection = strategicLines.length > 0 ? `\nSTRATEGIC POSITION:\n${strategicLines.join('\n')}` : '';

  const year = context.year as number || 1;
  const isInvestmentPeriod = year <= 5;

  return `You are writing the annual chronicle for a private equity fund — a professional investment vehicle managing third-party capital with a fixed 10-year life. The tone should be measured, professional, and return-focused — think quarterly LP letter, not startup blog post.

FUND: ${context.fundName || context.holdcoName}
YEAR: ${context.year} of 10 (${isInvestmentPeriod ? 'Investment Period' : 'Harvest Period'})

FUND METRICS:
- Gross MOIC: ${context.grossMoic || 'N/A'}
- DPI: ${context.dpi || '0.0x'}
- Deployed: ${context.deploymentPct || '0%'}
- Dry Powder: ${context.dryPowder || 'N/A'}
- Hurdle Progress: ${context.hurdleProgress || 'N/A'} of 8% annual ($216M)
- Est. Carry: ${context.estimatedCarry || '$0'}
- LP Sentiment: ${context.lpSatisfactionTone || 'confident'}

KEY FINANCIALS:
${context.totalRevenue ? `- Revenue: ${context.totalRevenue}${context.revenueGrowth ? ` [${context.revenueGrowth} YoY]` : ''}\n` : ''}- EBITDA: ${context.totalEbitda}${context.prevTotalEbitda ? ` (prior: ${context.prevTotalEbitda})` : ''}${context.ebitdaGrowth ? ` [${context.ebitdaGrowth} YoY]` : ''}
${context.avgMargin ? `- Avg EBITDA Margin: ${context.avgMargin}${context.marginChange ? ` [${context.marginChange} vs prior year]` : ''}\n` : ''}- Net Debt/EBITDA: ${context.leverage}
- Portfolio: ${context.portfolioCount} companies
${strategicSection}

THIS YEAR'S ACTIVITY:
${context.actions || 'Capital deployed into pipeline opportunities'}

MARKET: ${context.marketConditions || 'Normal'}
${context.concerns ? `\nCONCERNS: ${context.concerns}` : ''}
${context.positives ? `\nSTRENGTHS: ${context.positives}` : ''}
${context.narrativeToneGuidance ? `\nNARRATIVE PHASE GUIDANCE: ${context.narrativeToneGuidance}` : ''}

WRITING GUIDELINES:
- 3-4 sentences, under 80 words
- Use PE vocabulary naturally: "portfolio companies" not "businesses", "platform" not "group", "deployment" not "spending", "dry powder" not "cash on hand", "value creation" not "improvements", "exit" not "sale"
- Reference the fund lifecycle: deployment velocity in Years 1-5, value creation in Years 3-7, harvesting and DPI in Years 6-10
${context.lpSatisfactionTone === 'cautious' ? '- Subtly reference LP expectations or quarterly call pressure\n' : ''}${context.lpSatisfactionTone === 'frustrated' ? '- Reference governance concerns or LP scrutiny more directly\n' : ''}- Never mention specific dollar amounts for carry (it changes constantly)
- Never use exclamation marks or casual language
- Do NOT include LP reactions or investor sentiment — that is handled separately by LP character dialogues
- Use ONLY the exact financial figures provided above — do NOT invent, calculate, or round your own numbers
- Do NOT mention portfolio quality ratings or scores
${(context.portfolioCount as number) === 0 ? '- The fund has just opened. Capital is committed but undeployed. Reference the deployment mandate, deal pipeline, and the management fee clock ticking on uninvested capital.\n' : ''}
Write 3-4 sentences in an LP letter style. Keep it under 80 words. Respond with just the narrative text.`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (await validateAIRequest(req, res)) return;

  try {
    const { type, context: rawContext } = req.body as NarrativeRequest;

    if (!type || !rawContext || typeof rawContext !== 'object') {
      return res.status(400).json({ error: 'Missing type or context' });
    }

    const context = sanitizeContext(rawContext);

    let prompt: string;
    switch (type) {
      case 'event':
        prompt = buildEventPrompt(context);
        break;
      case 'business_update':
        prompt = buildBusinessUpdatePrompt(context);
        break;
      case 'year_chronicle':
        prompt = context.isFundManagerMode
          ? buildPEFundChroniclePrompt(context)
          : context.isFamilyOfficeMode
            ? buildFamilyOfficeChroniclePrompt(context)
            : buildYearChroniclePrompt(context);
        break;
      default:
        return res.status(400).json({ error: 'Invalid narrative type' });
    }

    const result = await callAnthropic(prompt, 200);

    if (!result.content) {
      return res.status(502).json({ error: result.error || 'AI service temporarily unavailable' });
    }

    return res.status(200).json({ narrative: result.content.trim() });
  } catch (error) {
    console.error('Generate narrative error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

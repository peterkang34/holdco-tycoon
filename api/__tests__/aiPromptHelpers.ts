import { vi } from 'vitest';

// ai.ts reads the key once at import, so it must be set before any handler module loads.
process.env.ANTHROPIC_API_KEY = 'test-key';

export interface FetchCapture {
  /** Body of the last request the browser client sent to /api/ai/*, after a JSON round trip. */
  clientBody: () => Record<string, unknown>;
  /** User prompt of the last request sent to Anthropic. */
  prompt: () => string;
  /** Number of requests sent to Anthropic. */
  aiCalls: () => number;
}

/** Stub fetch for both sides: the browser client's calls to /api and the endpoint's call to Anthropic. */
export function captureFetch(): FetchCapture {
  let clientBody: Record<string, unknown> | undefined;
  const prompts: string[] = [];

  vi.stubGlobal('fetch', async (url: string, init?: { body?: string }) => {
    if (url === '/api/ai/status') return { ok: true, json: async () => ({ enabled: true }) };
    const body = JSON.parse(init?.body ?? 'null');
    if (url.startsWith('/api/')) {
      clientBody = body;
      return { ok: true, json: async () => ({}) };
    }
    prompts.push(body.messages[0].content);
    return { ok: true, json: async () => ({ content: [{ text: '{"tagline":"t","description":"d"}' }] }) };
  });

  return {
    clientBody: () => {
      if (!clientBody) throw new Error('client sent no request');
      return clientBody;
    },
    prompt: () => {
      if (prompts.length === 0) throw new Error('no prompt was sent');
      return prompts[prompts.length - 1];
    },
    aiCalls: () => prompts.length,
  };
}

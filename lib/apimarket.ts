// shortcut: gateway URL pattern taken from api.market's published MCP config (prod.api.market + x-api-market-key);
// confirm it with a real key in the API playground and change it here if it differs.
export const GATEWAY = 'https://prod.api.market/api/v1';

function key(): string {
  const k = process.env.API_MARKET_KEY;
  if (!k) throw new Error('API_MARKET_KEY is not set');
  return k;
}

export async function callGateway(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${GATEWAY}${path}`, {
    ...init,
    headers: { 'x-api-market-key': key(), 'content-type': 'application/json', ...init.headers },
    signal: init.signal ?? AbortSignal.timeout(30_000),
  });
}

// Text2Embed on API.market: OpenAI-style /v1/embeddings, 384 dimensions.
export async function embed(texts: string[]): Promise<number[][]> {
  const r = await callGateway('/pramod-shinde-05/text2embed/v1/embeddings', {
    method: 'POST',
    body: JSON.stringify({ input: texts }),
  });
  if (!r.ok) throw new Error(`embeddings failed ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const j = (await r.json()) as { data: { embedding: number[] }[] };
  if (j.data?.length !== texts.length) throw new Error('embeddings: wrong number of vectors returned');
  return j.data.map((d) => d.embedding);
}

export const toVector = (v: number[]) => `[${v.join(',')}]`;

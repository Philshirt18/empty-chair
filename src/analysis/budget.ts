import { kvs } from '@forge/kvs';

// Forge LLM tokens are billed to the app's developer, with no free allowance. A daily budget per site keeps
// the cost of a free app bounded. Each fresh analysis or invitation batch uses one unit; cached results are free.
export const DAILY_LIMIT = 40;

const today = () => new Date().toISOString().slice(0, 10);

/** Takes one unit from today's budget. Returns false when the budget is used up. */
export async function takeBudget(): Promise<boolean> {
  const key = `budget:${today()}`;
  const used = ((await kvs.get(key)) as number | undefined) ?? 0;
  if (used >= DAILY_LIMIT) {
    console.log(`[budget] daily limit of ${DAILY_LIMIT} reached`);
    return false;
  }
  await kvs.set(key, used + 1, { ttl: { value: 2, unit: 'DAYS' } });
  return true;
}

export const LIMIT_MESSAGE = `Empty Chair has reached today's limit of ${DAILY_LIMIT} fresh checks for this site. Earlier results stay available. Try again tomorrow.`;

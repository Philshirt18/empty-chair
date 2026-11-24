import { chat, list } from '@forge/llm';

export type Tier = 'large' | 'small';

let cachedModels: Record<Tier, string> | null = null;

/**
 * "large" reads the decision itself. "small" writes short texts from evidence that is already found.
 * Forge LLM usage is billed per token to the app's developer, so the cheaper model is used where it is enough.
 */
async function model(tier: Tier): Promise<string> {
  if (!cachedModels) {
    const { models } = await list();
    const active = models.filter((m) => m.status === 'active').map((m) => m.model);
    const large = newest(active, 'sonnet') ?? active[0];
    if (!large) throw new Error('No Forge LLM model is available.');
    const small = newest(active, 'haiku') ?? large;
    cachedModels = { large, small };
    console.log(`[llm] models available: ${active.join(', ')}; using large=${large} small=${small}`);
  }
  return cachedModels[tier];
}

/** The newest model of a family, e.g. "claude-sonnet-5-5" over "claude-sonnet-4-6". Date suffixes are ignored. */
function newest(models: string[], family: string): string | undefined {
  const version = (m: string) =>
    (m.split(family)[1] ?? '')
      .split('-')
      .filter((p) => /^\d{1,3}$/.test(p))
      .map(Number);
  return models
    .filter((m) => m.includes(family))
    .sort((a, b) => {
      const va = version(a);
      const vb = version(b);
      for (let i = 0; i < Math.max(va.length, vb.length); i++) {
        const d = (vb[i] ?? 0) - (va[i] ?? 0);
        if (d) return d;
      }
      return 0;
    })[0];
}

/** Sends one system and one user message and returns the text of the first choice. */
export async function ask(system: string, user: string, maxTokens = 1200, tier: Tier = 'large'): Promise<string> {
  const response = await chat({
    model: await model(tier),
    temperature: 0.2,
    max_completion_tokens: maxTokens,
    messages: [
      { role: 'system', content: [{ type: 'text', text: system }] },
      { role: 'user', content: [{ type: 'text', text: user }] },
    ],
  });
  const content = response.choices[0]?.message.content;
  if (typeof content === 'string') return content;
  return (content ?? []).map((part) => part.text).join('');
}

/** Like ask, but parses the first JSON object in the reply. */
export async function askJson<T>(system: string, user: string, maxTokens = 1200, tier: Tier = 'large'): Promise<T> {
  const text = await ask(`${system}\nReply with one JSON object and nothing else.`, user, maxTokens, tier);
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error('The model did not return JSON.');
  return JSON.parse(text.slice(start, end + 1)) as T;
}

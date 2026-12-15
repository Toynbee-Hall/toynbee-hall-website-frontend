/*
 * The "I'm looking for…" assistant (the `siteAssistant` block, components/SiteAssistant.tsx), answered by
 * Toynbee Hall's CustomGPT agent (https://docs.customgpt.ai/). The browser sends the visitor's question and,
 * after the first answer, the conversation's session id. This route starts a CustomGPT conversation when there
 * is none, sends the question, and returns the answer with up to three source pages.
 *
 * The API key is a server setting (CUSTOMGPT_API_KEY in .env.local, or .env on the server), so it never reaches
 * the browser. CUSTOMGPT_PROJECT_ID names the agent; without it the route uses the account's first agent.
 */

export const dynamic = 'force-dynamic';

const API = 'https://app.customgpt.ai/api/v1';
const SITE_HOSTS = new Set(['toynbeehall.org.uk', 'www.toynbeehall.org.uk']);
const sessionPattern = /^[A-Za-z0-9-]{1,100}$/;

type Source = { title: string; href: string };
type Reply =
  | { ok: true; answer: string; sessionId: string; sources: Source[] }
  | { ok: false; reason: 'invalid' | 'busy' | 'unavailable' | 'error' };
const reply = (body: Reply, status = 200) => Response.json(body, { status });

/* A light limit per visitor, so the agent's message allowance can't be spent by one script */
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter(time => now - time < 60_000);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.clear();
  return times.length > 15;
}

async function customGpt<T>(path: string, key: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, Accept: 'application/json', 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(45_000),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`CustomGPT ${init.method ?? 'GET'} ${path.replace(/conversations\/[^/]+/, 'conversations/…')}: ${response.status} ${(await response.text()).slice(0, 300)}`);
  return (await response.json() as { data: T }).data;
}

let projectId: Promise<string> | undefined;
function agentId(key: string) {
  if (process.env.CUSTOMGPT_PROJECT_ID) return Promise.resolve(process.env.CUSTOMGPT_PROJECT_ID);
  projectId ??= customGpt<{ data: { id: number; project_name: string }[] }>('/projects', key).then(page => {
    const first = page.data[0];
    if (!first) throw new Error('CustomGPT: the account has no agents');
    console.info(`Site assistant: using CustomGPT agent ${first.id} (${first.project_name}). Set CUSTOMGPT_PROJECT_ID to choose another.`);
    return String(first.id);
  }).catch(error => { projectId = undefined; throw error; });
  return projectId;
}

/* Links to this site become local paths, so they work on every copy of the site */
function localHref(url: string) {
  try {
    const parsed = new URL(url);
    return SITE_HOSTS.has(parsed.hostname) ? `${parsed.pathname}${parsed.search}${parsed.hash}` : parsed.href;
  } catch { return undefined; }
}

/* Whether the assistant can answer here: the homepage hero shows it only then, and keeps its pathway cards otherwise. No CustomGPT call */
export function GET() {
  return Response.json({ available: Boolean(process.env.CUSTOMGPT_API_KEY) }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const key = process.env.CUSTOMGPT_API_KEY;
  if (!key) { console.error('Site assistant: CUSTOMGPT_API_KEY is not set'); return reply({ ok: false, reason: 'unavailable' }, 503); }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'local';
  if (tooMany(ip)) return reply({ ok: false, reason: 'busy' }, 429);

  const body = await request.json().catch(() => undefined) as { message?: unknown; sessionId?: unknown } | undefined;
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 600) : '';
  const given = typeof body?.sessionId === 'string' && sessionPattern.test(body.sessionId) ? body.sessionId : undefined;
  if (!message) return reply({ ok: false, reason: 'invalid' }, 400);

  try {
    const project = await agentId(key);
    const sessionId = given ?? (await customGpt<{ session_id: string }>(`/projects/${project}/conversations`, key, {
      method: 'POST', body: JSON.stringify({ name: 'Website visitor' }),
    })).session_id;

    const answer = await customGpt<{ openai_response: string; citations?: number[] }>(
      `/projects/${project}/conversations/${sessionId}/messages?stream=false&lang=en`, key,
      { method: 'POST', body: JSON.stringify({ prompt: message, stream: 0 }) },
    );

    const citations = await Promise.all((answer.citations ?? []).slice(0, 3).map(id =>
      customGpt<{ title?: string; url?: string }>(`/projects/${project}/citations/${id}`, key).catch(() => undefined)));
    const sources: Source[] = [];
    for (const citation of citations) {
      const href = citation?.url && localHref(citation.url);
      if (href && !sources.some(source => source.href === href)) sources.push({ title: citation.title?.replace(/\s*[-|–]\s*Toynbee Hall\s*$/i, '') || href, href });
    }

    return reply({ ok: true, answer: answer.openai_response, sessionId, sources });
  } catch (error) {
    console.error('Site assistant:', error instanceof Error ? error.message : error);
    return reply({ ok: false, reason: 'error' }, 502);
  }
}

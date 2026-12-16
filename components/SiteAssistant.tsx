'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { SiteAssistantSettings } from '../content/types';

type Source = { title: string; href: string };
type Turn = { role: 'visitor' | 'assistant'; text: string; sources?: Source[] };
/** A suggestion shown as `label` that asks `question` (the homepage hero's, from its pathway card titles) */
export type Suggestion = { label: string; question: string };

const reasons: Record<string, string> = {
  busy: 'You’ve asked a lot of questions in a short time. Please wait a minute and try again.',
  invalid: 'Please type what you’re looking for.',
};

/* Links and bold text in one line of the answer, as React elements (the answer is never inserted as HTML) */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2] ?? match[4];
    if (href) {
      const local = href.replace(/^https?:\/\/(www\.)?toynbeehall\.org\.uk/i, '') || '/';
      const external = /^https?:/i.test(local);
      parts.push(<a key={match.index} href={local} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{match[1] ?? href}</a>);
    } else parts.push(<strong key={match.index}>{match[3]}</strong>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/* Paragraphs and simple lists from the agent's Markdown */
function Answer({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return <>{blocks.map((block, i) => {
    const lines = block.split('\n').map(line => line.trim()).filter(Boolean);
    const bullet = /^([-*•]|\d+[.)])\s+/;
    if (lines.length && lines.every(line => bullet.test(line))) {
      const List = /^\d/.test(lines[0]) ? 'ol' : 'ul';
      return <List key={i}>{lines.map((line, j) => <li key={j}>{inline(line.replace(bullet, ''))}</li>)}</List>;
    }
    return <p key={i}>{lines.map((line, j) => <Fragment key={j}>{j > 0 && <br/>}{inline(line.replace(/^#+\s*/, ''))}</Fragment>)}</p>;
  })}</>;
}

/** The conversation and how to ask: shared by the `siteAssistant` block and the homepage hero's dialog (components/AssistantDialog.tsx) */
export function useAssistant(block: SiteAssistantSettings, onUnavailable?: () => void) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [sessionId, setSessionId] = useState<string>();
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string>();
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const ask = async (question: string) => {
    const message = question.trim();
    if (!message || sending) return;
    setTurns(current => [...current, { role: 'visitor', text: message }]);
    setDraft('');
    setFailure(undefined);
    setSending(true);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, sessionId }),
      });
      const result = await response.json().catch(() => undefined) as
        { ok: true; answer: string; sessionId: string; sources: Source[] } | { ok: false; reason?: string } | undefined;
      if (result?.ok) {
        setSessionId(result.sessionId);
        setTurns(current => [...current, { role: 'assistant', text: result.answer, sources: result.sources }]);
      } else {
        const reason = result?.reason ?? '';
        setFailure(reasons[reason] ?? block.failureMessage);
        if (!reasons[reason]) onUnavailable?.();
      }
    } catch {
      setFailure(block.failureMessage);
      onUnavailable?.();
    } finally {
      setSending(false);
      input.current?.focus();
    }
  };
  const restart = () => { setTurns([]); setSessionId(undefined); setFailure(undefined); input.current?.focus(); };

  return { turns, sending, failure, draft, setDraft, input, ask, restart };
}
export type Assistant = ReturnType<typeof useAssistant>;

/*
 * The conversation, any error, the question box, the suggestions (until the first question) and the small print.
 * `labelledBy` names an element elsewhere (the dialog's title) that labels the question box instead of its own label.
 */
export function AssistantPanel({ block, id, assistant, suggestions, labelledBy }: {
  block: SiteAssistantSettings; id: string; assistant: Assistant; suggestions?: Suggestion[]; labelledBy?: string;
}) {
  const { turns, sending, failure, draft, setDraft, input, ask, restart } = assistant;
  const chips = suggestions ?? block.suggestions?.map(item => typeof item === 'string' ? { label: item, question: item } : item);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' }); }, [turns, sending]);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void ask(draft); };

  return <div className="site-assistant-panel">
    {(turns.length > 0 || sending) && <div className="site-assistant-log" ref={log} role="log" aria-live="polite" aria-label="Conversation" tabIndex={0}>
      {turns.map((turn, i) => <div className={`site-assistant-turn site-assistant-${turn.role}`} key={i}>
        <p className="site-assistant-who">{turn.role === 'visitor' ? 'You' : block.assistantName}</p>
        {turn.role === 'visitor' ? <p>{turn.text}</p> : <Answer text={turn.text}/>}
        {turn.sources && turn.sources.length > 0 && <div className="site-assistant-sources">
          <p>{block.sourcesLabel}</p>
          <ul>{turn.sources.map(source => <li key={source.href}><a href={source.href}>{source.title}</a></li>)}</ul>
        </div>}
      </div>)}
      {sending && <p className="site-assistant-thinking" role="status">{block.thinkingLabel}</p>}
    </div>}
    {failure && <div className="site-assistant-error" role="alert"><p>{failure}</p></div>}
    <form className="site-assistant-form" onSubmit={onSubmit}>
      {!labelledBy && <label id={`${id}-question-label`} htmlFor={`${id}-question`}>{block.inputLabel}</label>}
      <div className="site-assistant-row">
        <input id={`${id}-question`} ref={input} type="text" value={draft} onChange={event => setDraft(event.target.value)} aria-labelledby={labelledBy}
          placeholder={turns.length > 0 ? block.followUpPlaceholder ?? block.placeholder : block.placeholder} maxLength={600} autoComplete="off" enterKeyHint="send"/>
        <button className="site-assistant-send" type="submit" aria-disabled={sending || undefined}>{sending ? block.thinkingLabel : block.submitLabel}</button>
      </div>
    </form>
    {turns.length === 0 && chips && chips.length > 0 && <div className="site-assistant-suggestions">
      <p id={`${id}-suggestions`}>{block.suggestionsLabel}</p>
      <ul aria-labelledby={`${id}-suggestions`}>{chips.map(chip => <li key={chip.label}>
        <button type="button" onClick={() => void ask(chip.question)} disabled={sending}>{chip.label}</button>
      </li>)}</ul>
    </div>}
    <div className="site-assistant-footer">
      {block.disclaimer && <p>{block.disclaimer.text}{block.disclaimer.link && <> <a href={block.disclaimer.link.href}>{block.disclaimer.link.label}</a></>}</p>}
      {turns.length > 0 && <button type="button" className="site-assistant-restart" onClick={restart}>{block.restartLabel}</button>}
    </div>
  </div>;
}

/*
 * The `siteAssistant` block: visitors type what they're looking for, or pick a suggestion, and Toynbee Hall's
 * CustomGPT agent answers through /api/assistant (app/api/assistant/route.ts), with links to the pages it used.
 * The conversation continues until the visitor starts again or leaves the page.
 */
export default function SiteAssistant({ block, id, intro }: { block: SiteAssistantSettings; id: string; intro: ReactNode }) {
  const assistant = useAssistant(block);
  return <section className="site-assistant" aria-labelledby={id}>
    <div className="site-assistant-intro">{intro}</div>
    <AssistantPanel block={block} id={id} assistant={assistant}/>
  </section>;
}

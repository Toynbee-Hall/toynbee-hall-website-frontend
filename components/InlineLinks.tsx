import type { ReactNode } from 'react';

/** Paragraph text with the given phrases turned into links (used by long-form paragraphs). */
export default function InlineLinks({ text, links = [] }: { text: string; links?: { text: string; href: string }[] }) {
  if (!links.length) return <>{text}</>;
  const matches = links.map(link => ({ ...link, start: text.indexOf(link.text) })).filter(x => x.start >= 0).sort((a, b) => a.start - b.start);
  const output: ReactNode[] = [];
  let cursor = 0;
  for (const [index, link] of matches.entries()) {
    if (link.start < cursor) continue;
    output.push(text.slice(cursor, link.start), <a href={link.href} key={`${link.href}-${index}`}>{link.text}</a>);
    cursor = link.start + link.text.length;
  }
  output.push(text.slice(cursor));
  return <>{output}</>;
}

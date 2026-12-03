import type { ListingPageContent } from '../content/types';
import { displayExcerpt } from '../content/excerpts';

type Item = ListingPageContent['items'][number];

/** One story, event or resource card, shared by the listing pages and the "More news and blogs" row on posts */
export default function ListingCard({ item, linkLabel = 'Read more', headingLevel = 2 }: { item: Item; linkLabel?: string; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  return <article className="listing-card">
    {item.image && <a className="listing-card-image" href={item.href} tabIndex={-1} aria-hidden="true"><img src={item.image.src} alt="" loading="lazy"/></a>}
    <div className="listing-card-copy">
      {(item.category || item.date) && <p className="listing-card-meta">{[item.category, item.date].filter(Boolean).join(' · ')}</p>}
      <Heading><a href={item.href}>{item.title}</a></Heading>
      {item.author && <p className="listing-byline">By {item.author}</p>}
      {item.summary && <p className="listing-card-summary">{displayExcerpt(item.summary)}</p>}
      {item.location && <p className="listing-location">{item.location}</p>}
      {item.format && <p className="listing-location">{item.format}</p>}
      <a className="listing-card-link" href={item.href} aria-label={`${linkLabel}: ${item.title}`}>{linkLabel}</a>
    </div>
  </article>;
}

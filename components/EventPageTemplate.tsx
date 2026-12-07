import type { EventPageContent } from '../content/types';
import { displayExcerpt } from '../content/excerpts';
import { brandFont } from '../app/brand-font';
import BrandBlockRenderer, { BrandPageBanner } from './BrandBlockRenderer';
import { bannerImageFor } from './PageBanner';
import '../app/brand-inventory.css';

/* Events sit under What's on, apart from the fundraising events, which have their own listing */
const parentOf = (route = '') => route.startsWith('/fundraising-events/')
  ? { label: 'Fundraising events', href: '/fundraising-events/' }
  : { label: 'What’s on', href: '/whats-on/' };

/*
 * An event, laid out like a news story: the brand split banner (title and summary beside the event photograph or
 * poster), breadcrumbs, then the event description beside an "Event details" panel with the date, time, venue and
 * booking link. Styles: the `.bi-article-*` and `.bi-aside-*` rules in app/brand-inventory.css.
 */
export default function EventPageTemplate({ data }: { data: EventPageContent }) {
  const date = data.dateLabel || [data.startsAt, data.endsAt].filter(Boolean).join(' – ');
  const intro = displayExcerpt(data.intro, true);
  const parent = parentOf(data.route);
  const hasDetails = date || data.timeLabel || data.venue || data.bookingStatus || data.bookingLink;
  /* The imported description often opens with the event title again, which the banner already shows */
  const blocks = data.blocks.map(block => block.type === 'longForm' && block.sections[0]?.type === 'heading'
    && block.sections[0].text.toLowerCase().replace(/\W/g, '').startsWith(data.title.toLowerCase().replace(/\W/g, '').slice(0, 30))
    ? { ...block, sections: block.sections.slice(1) } : block);

  return <main id="main" className={`bi bi-brand-page bi-article-page bi-event-page ${brandFont.variable}`}>
    <div className="bi-section bi-section-pageBanner">
      <BrandPageBanner tone="cream" eyebrow="Event" title={data.title} intro={intro} image={data.image ?? bannerImageFor(data.route ?? data.slug)}>
        {date && <p className="bi-article-meta">{data.startsAt ? <time dateTime={data.startsAt}>{date}</time> : <span>{date}</span>}{data.timeLabel && <span>{data.timeLabel}</span>}</p>}
      </BrandPageBanner>
    </div>

    <div className="bi-section bi-wrap bi-article-section">
      <nav className="bi-breadcrumbs" aria-label="Breadcrumb"><ol>
        <li><a href="/">Home</a></li>
        <li><a href={parent.href}>{parent.label}</a></li>
        <li aria-current="page">{data.title}</li>
      </ol></nav>

      <div className="bi-article-layout">
        <article className="bi-article-body">
          {blocks.map((block, i) => <BrandBlockRenderer block={block} key={`${block.type}-${i}`}/>)}
          <div className="bi-article-foot"><a className="bi-back-link" href={parent.href}>Back to {parent.label.charAt(0).toLowerCase() + parent.label.slice(1)}</a></div>
        </article>

        {hasDetails && <aside className="bi-article-aside" aria-label="Event details">
          <section className="bi-aside-panel">
            <h2>Event details</h2>
            <dl className="bi-aside-details">
              {date && <><dt>Date</dt><dd>{data.startsAt ? <time dateTime={data.startsAt}>{date}</time> : date}</dd></>}
              {data.timeLabel && <><dt>Time</dt><dd>{data.timeLabel}</dd></>}
              {data.venue && <><dt>Venue</dt><dd>{data.venue}</dd></>}
              {data.bookingStatus && <><dt>Booking</dt><dd>{data.bookingStatus}</dd></>}
            </dl>
            {data.bookingLink && <a className="bi-button bi-button-navy" href={data.bookingLink.href}>{data.bookingLink.label}</a>}
          </section>
        </aside>}
      </div>
    </div>
  </main>;
}

import type { CSSProperties, ReactNode } from 'react';
import type { BannerStyle, BannerTone, ContentBlock, Link, Media, TintTheme } from '../content/types';
import Timeline from './Timeline';
import HeroVideo from './HeroVideo';
import InlineLinks from './InlineLinks';
import CountUp from './CountUp';
import ChangeModel from './ChangeModel';
import DonationForm from './DonationForm';
import DonationEmbed from './DonationEmbed';
import HorizontalScroller from './HorizontalScroller';
import ReportContents from './ReportContents';
import VirtualTour from './VirtualTour';
import CardBiography from './CardBiography';
import WhatsOn from './WhatsOn';
import CommunityTimetable from './CommunityTimetable';
import EnquiryForm from './EnquiryForm';
import NewsletterSignup from './NewsletterSignup';
import SiteAssistant from './SiteAssistant';
import HeroAssistant from './HeroAssistant';
import { BoundaryMap } from './BoundaryMap';

/*
 * Renders the shared content blocks using only the Toynbee Hall Brand Guidelines (2024):
 * the six-colour palette plus black and white (solids or tints), Outfit Light headings,
 * navy subheads, grey body copy, short orange rules, tinted panels, highlight bands and
 * linear icons in orange roundels. Text sits over a photograph only in the full-bleed page banner
 * and the hero, always on a navy shade, and the logo device is never used as decoration. Styles live in app/brand-inventory.css, scoped to `.bi`.
 */

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Button({ link, variant = 'navy', ariaLabel }: { link: Link; variant?: 'navy' | 'white'; ariaLabel?: string }) {
  return <a className={`bi-button bi-button-${variant}`} href={link.href} aria-label={ariaLabel}>{link.label}</a>;
}

function TextLink({ link, ariaLabel }: { link: Link; ariaLabel?: string }) {
  return <a className="bi-text-link" href={link.href} aria-label={ariaLabel}>{link.label}</a>;
}

/** Section heading set in a single colour (orange); a heading accent is joined to the heading, not set apart. */
function Heading({ heading, accent, level = 2, id }: { heading: string; accent?: string; level?: 2 | 3; id?: string }) {
  const Tag = `h${level}` as const;
  return <Tag className="bi-heading" id={id}>{accent ? `${heading} ${accent}` : heading}</Tag>;
}

/** Category and date for a news item, with the date kept on one line. */
function NewsMeta({ category, date }: { category?: string; date?: string }) {
  if (!category && !date) return null;
  return <p className="bi-news-meta">{category && <span className="bi-news-category">{category}</span>}{date && <span className="bi-nowrap">{date}</span>}</p>;
}

/* OpenStreetMap embed around a marker, about four streets across */
function mapEmbedUrl(lat: number, lon: number) {
  const bbox = [lon - 0.006, lat - 0.0032, lon + 0.006, lat + 0.0032].map(n => n.toFixed(5)).join(',');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
}

function Label({ children }: { children: ReactNode }) {
  return <p className="bi-label">{children}</p>;
}

function Figure({ image, className = '' }: { image: Media; className?: string }) {
  return <figure className={`bi-figure ${className}`}>
    <img src={image.src} alt={image.alt} loading="lazy" style={image.focalPoint ? { objectPosition: image.focalPoint } : undefined}/>
    {(image.caption || image.credit) && <figcaption>{image.caption}{image.caption && image.credit && ' · '}{image.credit && `Photo: ${image.credit}`}</figcaption>}
  </figure>;
}

/** A linear icon recoloured white inside an orange roundel. */
function Roundel({ src, label }: { src: string; label?: string }) {
  return <span className="bi-roundel" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    <span className="bi-roundel-icon" style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}/>
  </span>;
}

/** Icons from the live site that are already supplied as orange roundels. */
const isRoundelIcon = (src: string) =>
  (src.startsWith('/images/advice-icons/') && !src.includes('-outline')) || /135(?:-?x-?)135|in-person|by-phone|video-and-webchat|icons-for-website/i.test(src)
  /* Numbered roundel icons uploaded in 2025 for the clinic, venue and LinkAge Plus pages, such as 2025/09/18-1.png */
  || /\/wp-content\/uploads\/20(?:25|26)\/(?:09|10|12)\/\d{1,2}(?:-\d)?(?:-e\d+)?\.png$/.test(src);

const tintFor = (theme: TintTheme | undefined, index: number, cycle: boolean) =>
  cycle ? (['yellow', 'jade', 'blue'] as const)[index % 3] : theme ?? 'blue';

/**
 * The brand page banner, in three styles chosen from /banner-options/. Text is always left aligned.
 * - 'split' (default): copy on the orange tint, the photograph at full height to the window edge. `tone="cream"` puts the
 *   copy on the cream (yellow) tint instead; news, events, resources and listings use cream, the other brand pages orange.
 * - 'full-bleed': for top-level pages; the photograph fills the window with a navy shade behind white copy.
 * - 'text': for informational pages such as policies; no photograph.
 */
/** `children` adds page details under the intro, such as a post's date and share links */
export function BrandPageBanner({ eyebrow, title, intro, image, variant = 'split', tone = 'orange', headingLevel = 1, children }: { eyebrow?: string; title: string; intro?: string; image?: Media; variant?: BannerStyle; tone?: BannerTone; headingLevel?: 1 | 3; children?: ReactNode }) {
  const Title = headingLevel === 3 ? 'h3' : 'h1';
  const style = variant === 'text' || !image ? 'text' : variant;
  const copy = <div className="bi-page-banner-copy">
    {style === 'text' && <span className="bi-rule" aria-hidden="true"/>}
    {eyebrow && <Label>{eyebrow}</Label>}
    <Title>{title}</Title>
    {intro && <p>{intro}</p>}
    {children}
  </div>;
  const media = image && <figure className="bi-figure bi-page-banner-media"><img src={image.src} alt={image.alt}/></figure>;
  return <header className={`bi-page-banner bi-page-banner-${style}${tone === 'cream' && style !== 'full-bleed' ? ' bi-page-banner-cream' : ''}`}>
    {style === 'split' && <>{copy}{media}</>}
    {style === 'full-bleed' && <>{media}<div className="bi-page-banner-inner">{copy}</div></>}
    {style === 'text' && <div className="bi-page-banner-inner">{copy}</div>}
  </header>;
}

/* Default covers for resources without a cover image: a tinted card with a line icon and the file type (public/brand/file-types/) */
const fileTypes = [
  { key: 'pdf', label: 'PDF', test: /pdf/i, ext: /\.pdf$/i },
  { key: 'word', label: 'Word', test: /word|docx?\b/i, ext: /\.docx?$/i },
  { key: 'spreadsheet', label: 'Spreadsheet', test: /excel|spreadsheet|xlsx?\b|csv/i, ext: /\.(xlsx?|csv)$/i },
  { key: 'video', label: 'Video', test: /video|film/i, ext: /youtube\.com|youtu\.be|vimeo\.com|\.mp4$/i },
  { key: 'audio', label: 'Audio', test: /podcast|audio/i, ext: /\.mp3$|soundcloud|spotify/i },
  { key: 'file', label: 'File', test: /^$/, ext: /\.(zip|pptx?|txt|rtf|odt)$/i },
] as const;
export function fileTypeOf({ format = '', href }: { format?: string; href: string }) {
  const path = href.split(/[?#]/)[0];
  return fileTypes.find(type => type.test.test(format)) ?? fileTypes.find(type => type.ext.test(path)) ?? { key: 'web', label: 'Web page' };
}
const DefaultCover = ({ resource }: { resource: { format?: string; href: string } }) => {
  const type = fileTypeOf(resource);
  return <span className={`bi-resource-placeholder bi-file-${type.key}`} aria-hidden="true">
    <span className="bi-file-icon" style={{ maskImage: `url("/brand/file-types/${type.key}.svg")`, WebkitMaskImage: `url("/brand/file-types/${type.key}.svg")` }}/>
    <span>{type.label}</span>
  </span>;
};

/** `pageTitle` renders a hero heading as the page's h1, for use outside the inventory. */
export default function BrandBlockRenderer({ block, pageTitle = false }: { block: ContentBlock; pageTitle?: boolean }) {
  switch (block.type) {
    case 'reportContents':
      return <ReportContents label={block.label} items={block.items}/>;

    case 'reportPillar':
      return <section className={`bi-report-pillar bi-report-pillar-${block.theme ?? 'orange'}${block.heading.length > 32 ? ' bi-report-pillar-statement' : ''}`} id={block.id} aria-labelledby={`${block.id}-heading`}>
        <div className="bi-report-wrap">
          {block.eyebrow && <Label>{block.eyebrow}</Label>}
          <h2 id={`${block.id}-heading`}>{block.heading}</h2>
          {block.body && <p className="bi-report-pillar-body">{block.body}</p>}
          {block.links && <ul className="bi-report-pillar-links">{block.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
        </div>
      </section>;

    case 'reportChapter': {
      const headingId = `${block.id}-heading`;
      return <section className={`bi-report-chapter bi-report-${block.theme ?? 'white'}${block.imagePosition === 'left' ? ' bi-report-image-left' : ''}${block.image ? '' : ' bi-report-no-image'}${block.imageStyle === 'drawing' ? ' bi-report-drawing' : ''}`} id={block.id} aria-labelledby={headingId}>
        <div className="bi-report-wrap">
          {block.icon
            ? <span className="bi-report-icon" aria-hidden="true" style={{ maskImage: `url(${block.icon})`, WebkitMaskImage: `url(${block.icon})` }}/>
            : block.number && <span className="bi-report-number" aria-hidden="true">{block.number}</span>}
          <header className="bi-report-head">
            {(block.eyebrow || block.area) && <p className="bi-label">{block.eyebrow}{block.eyebrow && block.area && <span aria-hidden="true"> · </span>}{block.area && <span className="bi-report-area">{block.area}</span>}</p>}
            <h2 id={headingId}>{block.heading}</h2>
          </header>
          <div className="bi-report-body">
            <div className="bi-report-copy">
              {block.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {block.stories?.map(story => <div className="bi-report-story" key={story.heading}>
                <h3>{story.heading}</h3>
                {story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>)}
              {block.link && <div className="bi-actions"><Button link={block.link} variant={block.theme === 'navy' ? 'white' : 'navy'}/></div>}
            </div>
            {block.image && <Figure image={block.image} className="bi-report-media"/>}
          </div>
          {block.highlight && <p className="bi-report-highlight"><span>{block.highlight}</span></p>}
          {block.stats && <ul className="bi-report-stats">{block.stats.map(stat => <li key={stat.label}>
            <p className="bi-report-stat-value"><CountUp value={stat.value} from={stat.countFrom}/></p>
            <p className="bi-report-stat-label">{stat.label}</p>
          </li>)}</ul>}
          {block.flow && <ol className="bi-report-flow">{block.flow.map((step, i) => <li key={step.title}>
            <span className="bi-report-flow-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>)}</ol>}
          {block.list && <ul className="bi-report-list">{block.list.map(item => <li key={item.title + (item.detail ?? '')}>
            <p className="bi-report-list-title">{item.href ? <a href={item.href}>{item.title}</a> : item.title}</p>
            {item.detail && <p className="bi-report-list-detail">{item.detail}</p>}
          </li>)}</ul>}
          {block.quote && <figure className="bi-report-quote">
            <blockquote><p>{block.quote.quote}</p></blockquote>
            <figcaption>{block.quote.name}</figcaption>
          </figure>}
        </div>
      </section>;
    }

    case 'hero': {
      const Title = pageTitle ? 'h1' : 'h3';
      const pathways = block.pathways;
      const pathwayCards = pathways && <div className="bi-glass-pathways">
        <h2 className="bi-glass-label">{pathways.label}</h2>
        <ul>{pathways.items.map(card => <li key={card.title}>
          <a className="bi-glass-card" href={card.href}>
            {card.image && <span className="bi-glass-icon" aria-hidden="true" style={{ maskImage: `url("${card.image.src}")`, WebkitMaskImage: `url("${card.image.src}")` }}/>}
            <span className="bi-glass-title">{card.title}</span>
            {card.description && <span className="bi-glass-text">{card.description}</span>}
            <span className="bi-glass-arrow" aria-hidden="true">→</span>
          </a>
        </li>)}</ul>
      </div>;
      return <section className={`bi-cover${pathways ? ' bi-cover-with-pathways' : ''}`}>
        <div className="bi-cover-copy">
          {block.eyebrow && <Label>{block.eyebrow}</Label>}
          <Title className={block.headingHidden ? 'bi-visually-hidden' : 'bi-cover-title'}>{block.headingLines.map(line => <span key={line}>{line}</span>)}</Title>
          {block.body && <p>{block.body}</p>}
          {(block.link || block.secondaryLink) && <div className="bi-actions">{block.link && <Button link={block.link}/>}{block.secondaryLink && <TextLink link={block.secondaryLink}/>}</div>}
          {/* The assistant's question box, or the pathway cards as its fallback, as translucent glass panels over the foot of the video */}
          {block.assistant ? <HeroAssistant settings={block.assistant}
            suggestions={block.assistant.suggestions ? undefined : (pathways?.items ?? []).map(card => ({ label: card.title, question: `I’m looking for ${card.title.toLowerCase()}` }))}>{pathwayCards}</HeroAssistant> : pathwayCards}
        </div>
        {block.image && (block.video ? <HeroVideo video={block.video} image={block.image}/> : <Figure image={block.image} className="bi-cover-media"/>)}
      </section>;
    }

    case 'whatsOn':
      return <WhatsOn block={block}/>;

    case 'communityTimetable':
      return <CommunityTimetable block={block}/>;

    case 'cardGrid': {
      const icons = block.imageStyle === 'icon';
      const logos = block.imageStyle === 'logo';
      const photos = block.imageStyle === 'photo';
      const pathways = block.variant === 'pathways';
      const scroll = block.layout === 'scroll';
      const count = block.items.length;
      const columns = block.columns ?? (count === 5 ? 5 : count % 3 === 0 ? 3 : count === 4 ? 4 : 2);
      const cards = block.items.map((card, i) => {
        /* Homepage pathways: a navy lead card (any card with a theme), then white cards with an orange top rule */
        const surface = pathways ? (card.theme ? 'solid-navy' : 'pathway-plain') : `tint-${tintFor(card.theme, i, icons)}`;
        const linkLabel = card.linkLabel ?? 'Learn more';
        return <article className={`bi-card bi-${surface}`} key={`${card.title}-${i}`}>
          {card.image && (icons ? <Roundel src={card.image.src}/> : logos ? <span className="bi-card-logo"><img src={card.image.src} alt={card.image.alt} loading="lazy"/></span> : isRoundelIcon(card.image.src) ? <img className="bi-roundel-image" src={card.image.src} alt="" width="72" height="72" loading="lazy"/> : <Figure image={card.image} className={`bi-card-media${photos ? ' bi-card-photo' : ''}`}/>)}
          {block.numbered && !pathways && <span className="bi-card-number" aria-hidden="true">{i + 1}</span>}
          {card.meta && <Label>{card.meta}</Label>}
          <h3>{card.href ? <a href={card.href}>{card.title}</a> : card.title}</h3>
          {card.description && <p>{card.description}</p>}
          {card.more && <CardBiography name={card.title} role={card.meta} image={card.image} summary={card.more.summary} paragraphs={card.more.paragraphs}/>}
          {card.href && <span className="bi-card-link" aria-hidden="true">{linkLabel}</span>}
        </article>;
      });
      const style = `${pathways ? ' bi-cards-pathways' : ''}${logos ? ' bi-cards-logos' : ''}${photos ? ' bi-cards-photos' : ''}`;
      return <section className={`bi-block${pathways ? ' bi-block-pathways' : ''}${block.align === 'center' ? ' bi-block-centred' : ''}${block.showWith === 'assistant' ? ' bi-shows-with-assistant' : ''}`} id={block.id}>
        {(block.eyebrow || block.heading || block.intro) && <div className="bi-block-head">{block.eyebrow && <Label>{block.eyebrow}</Label>}{block.heading && <Heading heading={block.heading} accent={block.headingAccent}/>}{block.intro && <p className="bi-lead">{block.intro}</p>}</div>}
        {scroll
          ? <HorizontalScroller label={block.heading ?? 'Cards'} className={`bi-cards-row${style}`}>{cards}</HorizontalScroller>
          : <ul className={`bi-cards bi-cols-${columns}${style}`}>{cards.map(card => <li key={card.key}>{card}</li>)}</ul>}
      </section>;
    }

    case 'splitBanner':
      return <section className={`bi-split${block.imagePosition === 'left' ? ' bi-split-image-left' : ''}${block.theme && block.theme !== 'orange' ? ` bi-split-${block.theme}` : ''}`}>
        <div className="bi-split-copy">
          {block.eyebrow && <Label>{block.eyebrow}</Label>}
          <h2>{block.heading}</h2>
          {block.body && <p>{block.body}</p>}
          {block.link && <div className="bi-actions"><Button link={block.link}/></div>}
        </div>
        <Figure image={block.image} className="bi-split-media"/>
      </section>;

    case 'statement':
      return <section className="bi-statement">
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <h2>{block.heading}</h2>
        {block.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        {block.link && <div className="bi-actions"><Button link={block.link}/></div>}
      </section>;

    case 'imageText':
      return <section className={`bi-feature${block.variant === 'editorial' ? ' bi-feature-editorial' : ''}${block.imagePosition === 'right' ? ' bi-feature-image-right' : ''}`}>
        <div className="bi-feature-media">{block.images.slice(0, 2).map(image => <Figure key={image.src} image={image}/>)}</div>
        <div className="bi-feature-copy">
          {block.eyebrow && <Label>{block.eyebrow}</Label>}
          <Heading heading={block.heading} accent={block.headingAccent}/>
          {block.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          {block.link && <div className="bi-actions"><Button link={block.link}/></div>}
        </div>
      </section>;

    case 'newsList':
      return <section className="bi-block">
        <div className="bi-block-head bi-block-head-split">
          <div>{block.eyebrow && <Label>{block.eyebrow}</Label>}<Heading heading={block.heading} accent={block.headingAccent}/></div>
          {block.allLink && <TextLink link={block.allLink}/>}
        </div>
        {/* The lead story runs full width in landscape; the other stories sit in a scrolling row underneath */}
        <div className="bi-news">
          {block.items.slice(0, 1).map(item => <article className={`bi-news-lead ${item.theme === 'orange' ? 'bi-solid-orange' : item.theme === 'blue' ? 'bi-news-lead-tint' : 'bi-solid-navy'}`} key={item.href}>
            <Figure image={item.image} className="bi-news-media"/>
            <div className="bi-news-copy">
              <NewsMeta category={item.category} date={item.date}/>
              <h3><a href={item.href}>{item.title}</a></h3>
              {item.byline && <p className="bi-news-byline">{item.byline}</p>}
              <p className="bi-news-summary">{item.summary}</p>
              <Button link={{ href: item.href, label: block.readLabel }} variant={item.theme === 'blue' ? 'navy' : 'white'} ariaLabel={`${block.readLabel}: ${item.title}`}/>
            </div>
          </article>)}
          {/* The other stories scroll sideways, about three in view at a time on desktop */}
          {block.items.length > 1 && <HorizontalScroller label="More stories" className="bi-news-side">{block.items.slice(1).map(item => <article className="bi-news-card" key={item.href}>
            <Figure image={item.image} className="bi-news-media"/>
            <div className="bi-news-copy">
              <NewsMeta category={item.category} date={item.date}/>
              <h3><a href={item.href}>{item.title}</a></h3>
              <p className="bi-news-summary">{item.summary}</p>
              <TextLink link={{ href: item.href, label: block.readLabel }} ariaLabel={`${block.readLabel}: ${item.title}`}/>
            </div>
          </article>)}</HorizontalScroller>}
        </div>
      </section>;

    case 'quote':
      return block.variant === 'editorial'
        ? <figure className="bi-quote-band"><blockquote>{block.quote}</blockquote>{block.attribution && <figcaption>{block.attribution}</figcaption>}</figure>
        : <figure className="bi-quote"><span className="bi-rule" aria-hidden="true"/><blockquote>{block.quote}</blockquote>{block.attribution && <figcaption>{block.attribution}</figcaption>}</figure>;

    case 'quoteGrid':
      return <section className={`bi-block${block.align === 'center' ? ' bi-block-centred' : ''}`} id={block.id}>
        {(block.eyebrow || block.heading || block.intro) && <div className="bi-block-head">{block.eyebrow && <Label>{block.eyebrow}</Label>}{block.heading && <Heading heading={block.heading}/>}{block.intro && <p className="bi-lead">{block.intro}</p>}</div>}
        <ul className={`bi-quote-grid bi-cols-${Math.min(block.items.length, 3)}`}>{block.items.map((item, i) => <li key={`${item.name}-${i}`}><figure className="bi-quote-card">
          <blockquote>{item.quote}</blockquote>
          <figcaption>
            {item.image && <img src={item.image.src} alt={item.image.alt} width="48" height="48" loading="lazy"/>}
            <span><span className="bi-quote-name">{item.name}</span>{item.detail && <span className="bi-quote-detail">{item.detail}</span>}</span>
          </figcaption>
        </figure></li>)}</ul>
      </section>;

    case 'richText':
      return <section className="bi-block bi-prose">{block.heading && <Heading heading={block.heading} accent={block.headingAccent}/>}{block.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</section>;

    case 'longForm':
      return <section className="bi-block bi-prose">{block.sections.map((section, i) => {
        if (section.type === 'heading') return section.level === 3 ? <h3 key={i}>{section.text}</h3> : <Heading key={i} heading={section.text}/>;
        if (section.type === 'paragraph') return <p key={i}><InlineLinks text={section.text} links={section.links}/></p>;
        if (section.type === 'list') { const List = section.ordered ? 'ol' : 'ul'; return <List key={i}>{section.items.map((item, j) => <li key={j}>{item}</li>)}</List>; }
        if (section.type === 'image') return <Figure key={i} image={section.image}/>;
        return <figure className="bi-quote" key={i}><span className="bi-rule" aria-hidden="true"/><blockquote>{section.quote}</blockquote>{section.attribution && <figcaption>{section.attribution}</figcaption>}</figure>;
      })}</section>;

    case 'steps': {
      const connected = block.variant === 'connected';
      return <section className="bi-block">
        <div className="bi-block-head">{block.eyebrow && <Label>{block.eyebrow}</Label>}<Heading heading={block.heading}/>{block.intro && <p className="bi-lead">{block.intro}</p>}</div>
        <ol className={`bi-steps${connected ? ' bi-steps-connected' : ''}`} role="list">{block.steps.map((step, i) => <li key={`${step.title}-${i}`}>
          {connected && step.icon ? <Roundel src={step.icon}/> : <span className="bi-step-number" aria-hidden="true">{i + 1}</span>}
          <div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            {step.time && <p className="bi-meta">{step.time}</p>}
            {step.link && <TextLink link={step.link}/>}
          </div>
        </li>)}</ol>
      </section>;
    }

    case 'infoPanel':
      return <aside className={`bi-panel bi-tint-${block.theme ?? 'blue'}`}>
        <h2>{block.heading}</h2>
        {block.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        {block.items && <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>}
        {block.link && <div className="bi-actions"><Button link={block.link}/></div>}
      </aside>;

    case 'formEmbed': {
      const headingId = `bi-embed-${block.id ?? slugify(block.heading)}`;
      const privacy = block.privacy && <a href={block.privacy.href}>{block.privacy.label}</a>;
      const newTab = <span className="bi-visually-hidden"> (opens in a new tab)</span>;
      return <section className="bi-block bi-form-embed" id={block.id} aria-labelledby={headingId}>
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <Heading id={headingId} heading={block.heading}/>
        {block.intro && <p className="bi-lead">{block.intro}</p>}
        {block.display === 'frame'
          ? <>
              <iframe src={block.src} title={block.title} loading="lazy" style={{ '--bi-embed-height': `${block.height ?? 900}px` } as CSSProperties}/>
              {(block.link || privacy) && <p className="bi-form-embed-link">
                {block.link && <a href={block.link.href} target="_blank" rel="noopener">{block.link.label}{newTab}</a>}
                {block.link && privacy && ' · '}
                {privacy}
              </p>}
            </>
          : <div className="bi-form-panel bi-tint-blue bi-form-launch">
              {block.asks && <>
                <p className="bi-form-launch-label">You’ll be asked for</p>
                <ul>{block.asks.map(ask => <li key={ask}>{ask}</li>)}</ul>
              </>}
              {block.note && <p>{block.note}</p>}
              <a className="bi-button bi-button-navy" href={block.link?.href ?? block.src.replace(/[?&]embed=true/, '')} target="_blank" rel="noopener">
                {block.link?.label ?? 'Open the form'}{newTab}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>
              </a>
              {privacy && <p className="bi-small">{privacy}</p>}
            </div>}
      </section>;
    }

    case 'callout':
      return <aside className={`bi-panel bi-tint-blue bi-callout${block.align === 'center' ? ' bi-callout-centred' : ''}`}>
        <h2>{block.heading}</h2>
        <p>{block.body}</p>
        {block.link && <div className="bi-actions"><Button link={block.link}/></div>}
      </aside>;

    case 'virtualTour': {
      const headingId = `bi-tour-${block.id ?? slugify(block.heading)}`;
      return <section className="bi-block bi-tour" id={block.id} aria-labelledby={headingId}>
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <Heading id={headingId} heading={block.heading}/>
        {block.intro && <p className="bi-lead">{block.intro}</p>}
        <VirtualTour image={block.image} tourUrl={block.tourUrl} tourTitle={block.tourTitle}/>
        <p className="bi-tour-new-window"><a href={block.tourUrl} target="_blank" rel="noopener">Open the tour in a new window<span className="bi-visually-hidden"> (opens in a new tab)</span></a></p>
      </section>;
    }

    case 'map': {
      const headingId = `bi-map-${block.id ?? slugify(block.heading)}`;
      return <section className="bi-block bi-map" id={block.id} aria-labelledby={headingId}>
        <div className="bi-map-copy">
          {block.eyebrow && <Label>{block.eyebrow}</Label>}
          <Heading id={headingId} heading={block.heading}/>
          {block.intro && <p className="bi-lead">{block.intro}</p>}
          {block.address && <address>{block.address.map(line => <span key={line}>{line}</span>)}</address>}
          {block.link && <div className="bi-actions"><TextLink link={block.link}/></div>}
        </div>
        {block.outline
          ? <BoundaryMap outline={block.outline} title={block.mapTitle} label={block.outlineLabel}/>
          : <div className="bi-map-frame"><iframe title={block.mapTitle} src={mapEmbedUrl(block.latitude, block.longitude)} loading="lazy" referrerPolicy="no-referrer"/></div>}
      </section>;
    }

    case 'changeModel':
      return <ChangeModel block={block}/>;

    case 'impactStats':
      return <section className="bi-block">
        <div className="bi-block-head">{block.eyebrow && <Label>{block.eyebrow}</Label>}<Heading heading={block.heading}/>{block.intro && <p className="bi-lead">{block.intro}</p>}</div>
        <ul className="bi-stats">{block.stats.map((stat, i) => <li key={`${stat.value}-${i}`}>
          <p className="bi-stat-value">{stat.value}</p>
          <h3>{stat.label}</h3>
          {stat.detail && <p>{stat.detail}</p>}
          {stat.source && <TextLink link={stat.source}/>}
        </li>)}</ul>
      </section>;

    case 'contactRoutes':
      return <section className="bi-block">
        {block.heading && <Heading heading={block.heading}/>}
        <ul className="bi-contacts">{block.contacts.map(contact => <li key={`${contact.name}-${contact.email ?? contact.phone ?? ''}`}>
          <h3>{contact.name}</h3>
          {contact.description && <p>{contact.description}</p>}
          <dl>
            {contact.email && <><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></>}
            {contact.phone && <><dt>Phone</dt><dd><a className="bi-nowrap" href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a></dd></>}
            {contact.address && <><dt>Address</dt><dd>{contact.address}</dd></>}
            {contact.hours && <><dt>Opening times</dt><dd>{contact.hours}</dd></>}
          </dl>
          {contact.link && <TextLink link={contact.link}/>}
        </li>)}</ul>
      </section>;

    case 'schedule':
      return <section className="bi-block">
        <Heading heading={block.heading}/>
        {block.intro && <p className="bi-lead">{block.intro}</p>}
        {block.updated && <p className="bi-meta">Updated {block.updated}</p>}
        <div className="bi-table-wrap"><table className="bi-table">
          <thead><tr><th scope="col">Day</th><th scope="col">Time</th><th scope="col">Activity</th><th scope="col">Who and where</th></tr></thead>
          <tbody>{block.rows.map((row, i) => <tr key={`${row.day}-${row.time}-${i}`}>
            <th scope="row">{row.day}</th><td className="bi-nowrap">{row.time}</td>
            <td>{row.activity}{row.booking && <p><a href={row.booking.href}>{row.booking.label}</a></p>}</td>
            <td>{[row.audience, row.location].filter(Boolean).join(' · ')}</td>
          </tr>)}</tbody>
        </table></div>
      </section>;

    case 'resourceList':
      return <section className="bi-block">
        <Heading heading={block.heading}/>
        {block.intro && <p className="bi-lead">{block.intro}</p>}
        <ul className="bi-ruled-list bi-resource-list">{block.resources.map((resource, i) => {
          const meta = [resource.format, resource.fileSize, resource.date].filter(Boolean).join(' · ');
          return <li key={`${resource.href}-${i}`} className="bi-resource-with-cover">
            {resource.cover ? <Figure image={resource.cover} className="bi-resource-cover"/> : <DefaultCover resource={resource}/>}
            <div><a className="bi-list-title" href={resource.href}>{resource.title}</a>{resource.summary && <p>{resource.summary}</p>}{meta && <p className="bi-meta">{meta}</p>}</div>
          </li>;
        })}</ul>
      </section>;

    case 'linkList':
      return <section className="bi-block">
        {block.heading && <Heading heading={block.heading}/>}
        <ul className="bi-ruled-list">{block.items.map(item => <li key={item.href}><a className="bi-list-title" href={item.href}>{item.label}</a>{item.description && <p>{item.description}</p>}</li>)}</ul>
      </section>;

    case 'relatedContent':
      return <section className="bi-block">
        {block.heading && <Heading heading={block.heading}/>}
        <ul className="bi-related">{block.items.map((item, i) => <li key={`${item.href}-${i}`}><article>
          {item.image && <Figure image={item.image}/>}
          {item.type && <Label>{item.type}</Label>}
          <h3><a href={item.href}>{item.title}</a></h3>
          {item.summary && <p>{item.summary}</p>}
        </article></li>)}</ul>
      </section>;

    case 'accordion':
      return <section className="bi-block">
        {block.heading && <Heading heading={block.heading}/>}
        <div className="bi-accordion">{block.items.map((item, i) => <details key={`${item.title}-${i}`}>
          <summary>{item.title}</summary>
          <div>
            <p>{item.body}</p>
            {item.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
            {item.links && <ul>{item.links.map(link => <li key={link.href}><TextLink link={link}/></li>)}</ul>}
          </div>
        </details>)}</div>
      </section>;

    case 'imageGallery':
      return <section className="bi-block">
        {block.heading && <Heading heading={block.heading}/>}
        {block.intro && <p className="bi-lead">{block.intro}</p>}
        <div className={`bi-gallery bi-gallery-count-${Math.min(block.images.length, 6)}`}>{block.images.map((image, i) => <Figure key={`${image.src}-${i}`} image={image}/>)}</div>
      </section>;

    case 'logoGrid':
      return <section className="bi-block" aria-label={block.heading ? undefined : block.label}>
        {block.heading ? <Heading heading={block.heading}/> : <Label>{block.label}</Label>}
        <ul className="bi-logos">{block.logos.map(logo => <li key={logo.src}><img src={logo.src} alt={logo.alt} loading="lazy"/></li>)}</ul>
      </section>;

    case 'timeline':
      return <Timeline block={block} className="bi-timeline" headingClassName="bi-heading" eyebrowClassName="bi-label" linkClassName="bi-text-link"/>;

    case 'donationAppeal':
      return <section className="bi-appeal">
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <h2>{block.heading}</h2>
        <p>{block.body}</p>
        {block.impact && <p className="bi-appeal-impact">{block.impact}</p>}
        <div className="bi-actions"><Button link={block.primaryLink} variant="white"/>{block.secondaryLink && <TextLink link={block.secondaryLink}/>}</div>
      </section>;

    case 'donationForm':
      return <DonationForm block={block}/>;

    case 'donationEmbed':
      return <DonationEmbed block={block}/>;

    case 'newsletterSignup': {
      const id = `bi-signup-${slugify(block.heading)}`;
      return <NewsletterSignup block={block} id={id} intro={<div>
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <Heading id={id} heading={block.heading}/>
        {block.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        {block.privacy && <p className="bi-small">{block.privacy.text} <a href={block.privacy.link.href}>{block.privacy.link.label}</a></p>}
      </div>}/>;
    }

    case 'siteAssistant': {
      const id = `bi-assistant-${slugify(block.heading)}`;
      return <SiteAssistant block={block} id={id} intro={<>
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <Heading id={id} heading={block.heading}/>
        {block.intro && <p className="bi-lead">{block.intro}</p>}
      </>}/>;
    }

    case 'enquiryForm': {
      const id = `bi-form-${slugify(block.heading)}`;
      const fallback = !block.action && !block.hubspot && block.fallbackLink;
      return <section className="bi-block" aria-labelledby={id}>
        {block.eyebrow && <Label>{block.eyebrow}</Label>}
        <Heading id={id} heading={block.heading}/>
        {block.intro?.split('\n\n').map((paragraph, i) => <p className="bi-lead" key={i}><InlineLinks text={paragraph} links={block.introLinks}/></p>)}
        <EnquiryForm block={block} id={id} fallback={fallback || undefined}/>
      </section>;
    }
  }
}

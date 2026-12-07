import type { ArticlePageContent, ListingPageContent } from '../content/types';
import { pages } from '../content';
import site from '../content/site.json';
import { displayExcerpt } from '../content/excerpts';
import { brandFont } from '../app/brand-font';
import BrandBlockRenderer, { BrandPageBanner } from './BrandBlockRenderer';
import ListingCard from './ListingCard';
import { bannerImageFor } from './PageBanner';
import '../app/brand-inventory.css';

const newsListingRoute = '/news-and-blogs/';
const signoff = site.footer.signoff;
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.toynbeehall.org.uk').replace(/\/$/, '');

/*
 * Most intros are the WordPress excerpt: the start of the post, cut off mid-sentence. When the intro runs into the
 * post's first paragraph, show only what comes before it (an opening question or a byline, for example), so the
 * opening text is not shown twice. Otherwise show the intro, ending on a complete sentence.
 */
function standfirst(data: ArticlePageContent) {
  const first = data.blocks.flatMap(block => block.type === 'longForm' ? block.sections : [])
    .find((section): section is { type: 'paragraph'; text: string } => section.type === 'paragraph')?.text.trim();
  const intro = data.intro?.trim();
  if (intro && first) {
    const overlap = intro.indexOf(first.slice(0, 60));
    if (overlap === 0) return undefined;
    if (overlap > 0) return intro.slice(0, overlap).trim();
  }
  return displayExcerpt(intro, true);
}

const newsListing = () => Object.values(pages).find((page): page is ListingPageContent => page.template === 'listing' && page.route === newsListingRoute);

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { dateStyle: 'long' });

/*
 * A news or blog post, laid out like the Debt Free Advice posts: the brand split banner (title left, photograph right)
 * with the date and share links, the post beside a sidebar of categories and a call to get advice, then a link back
 * to the listing and the newest other stories.
 */
export default function ArticlePageTemplate({ data }: { data: ArticlePageContent }) {
  const intro = standfirst(data);
  const listing = newsListing();
  const more = data.related?.length ? [] : listing?.items.filter(item => item.href !== data.route).slice(0, 3) ?? [];
  const categories = (listing?.categories ?? []).map(name => ({ name, count: listing?.items.filter(item => item.category === name).length ?? 0 }));
  const url = `${siteUrl}${data.route ?? `/${data.slug}/`}`;
  const shareText = encodeURIComponent(data.title);
  const shareUrl = encodeURIComponent(url);
  const shares = [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}` },
    { label: 'Email', href: `mailto:?subject=${shareText}&body=${shareUrl}` },
  ];

  return <main id="main" className={`bi bi-brand-page bi-article-page ${brandFont.variable}`}>
    <div className="bi-section bi-section-pageBanner">
      <BrandPageBanner tone="cream" eyebrow={data.category ?? 'News and blogs'} title={data.title} intro={intro} image={data.image ?? bannerImageFor(data.route ?? data.slug)}>
        {(data.author || data.publishedAt || data.updatedAt) && <p className="bi-article-meta">
          {data.publishedAt && <time dateTime={data.publishedAt}>{formatDate(data.publishedAt)}</time>}
          {data.author && <span>By {data.author}</span>}
          {data.updatedAt && <span>Updated <time dateTime={data.updatedAt}>{formatDate(data.updatedAt)}</time></span>}
        </p>}
      </BrandPageBanner>
    </div>

    <div className="bi-section bi-wrap bi-article-section">
      <nav className="bi-breadcrumbs" aria-label="Breadcrumb"><ol>
        <li><a href="/">Home</a></li>
        <li><a href={newsListingRoute}>News and blogs</a></li>
        <li aria-current="page">{data.title}</li>
      </ol></nav>

      <div className="bi-article-layout">
        <article className="bi-article-body">
          {data.blocks.map((block, i) => <BrandBlockRenderer block={block} key={`${block.type}-${i}`}/>)}
          <div className="bi-article-foot">
            <div className="bi-share">
              <p className="bi-share-label">Share this story</p>
              <ul>{shares.map(share => <li key={share.label}><a href={share.href} target={share.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" aria-label={`Share on ${share.label}${share.href.startsWith('mailto:') ? '' : ' (opens in a new tab)'}`}>{share.label}</a></li>)}</ul>
            </div>
            <a className="bi-back-link" href={newsListingRoute}>Back to news and blogs</a>
          </div>
        </article>

        <aside className="bi-article-aside" aria-label="More from Toynbee Hall">
          {categories.length > 0 && <section className="bi-aside-panel">
            <h2>Categories</h2>
            <ul className="bi-aside-categories">{categories.map(({ name, count }) => <li key={name}>
              <a href={`${newsListingRoute}?category=${encodeURIComponent(name)}`} aria-current={name === data.category ? 'true' : undefined}><span>{name}</span><span className="bi-aside-count" aria-label={`${count} stories`}>{count}</span></a>
            </li>)}</ul>
          </section>}
          {/* A general call to action for now, from the footer sign-off, until a sidebar message is chosen */}
          <section className="bi-aside-panel bi-aside-cta">
            <h2>{signoff.heading}</h2>
            <p>{signoff.body}</p>
            <div className="bi-aside-actions">
              <a className="bi-button bi-button-navy" href={signoff.primaryLink.href}>{signoff.primaryLink.label}</a>
              <a className="bi-text-link" href={signoff.secondaryLink.href}>{signoff.secondaryLink.label}</a>
            </div>
          </section>
        </aside>
      </div>
    </div>

    {data.related?.length ? <div className="bi-section bi-wrap"><BrandBlockRenderer block={{ type: 'relatedContent', heading: 'Related stories', items: data.related }}/></div> : null}
    {more.length > 0 && <section className="bi-section bi-wrap bi-article-more" aria-labelledby="article-more-heading">
      <div className="bi-block-head bi-block-head-split"><h2 className="bi-heading" id="article-more-heading">More news and blogs</h2><a className="bi-text-link" href={newsListingRoute}>All news and blogs</a></div>
      <ul className="listing-grid">{more.map(item => <li key={item.href}><ListingCard item={item} headingLevel={3}/></li>)}</ul>
    </section>}
  </main>;
}

import type { ResourcePageContent } from '../content/types';
import { displayExcerpt } from '../content/excerpts';
import { brandFont } from '../app/brand-font';
import BrandBlockRenderer, { BrandPageBanner } from './BrandBlockRenderer';
import { bannerImageFor } from './PageBanner';
import '../app/brand-inventory.css';

/* Reports sit in the research library; the training resources have their own listing */
const parentOf = (route = '') => route.startsWith('/research-library/')
  ? { label: 'Research library', href: '/research/research-library-2/' }
  : { label: 'Resources', href: '/training-resources/' };

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { dateStyle: 'long' });

/*
 * A report or resource, laid out like a news story: the brand split banner (title and summary beside the cover),
 * breadcrumbs, then the description beside a "Download this resource" panel. A resource with no description shows its
 * downloads in the main column. Styles: the `.bi-article-*` and `.bi-aside-*` rules in app/brand-inventory.css.
 */
export default function ResourcePageTemplate({ data }: { data: ResourcePageContent }) {
  const intro = displayExcerpt(data.intro, true);
  const parent = parentOf(data.route);
  const downloads = data.downloads.length > 0 && <section className="bi-aside-panel">
    <h2>Download this resource</h2>
    <ul className="bi-aside-downloads">{data.downloads.map(file => <li key={file.href}>
      <a href={file.href}>{file.title}</a>
      {(file.format || file.fileSize) && <span>{[file.format, file.fileSize].filter(Boolean).join(' · ')}</span>}
    </li>)}</ul>
  </section>;
  /* Until each training resource's file is added, the page links to the resource on the previous website */
  const original = !data.blocks.length && !data.downloads.length && data.route?.startsWith('/training-resources/') ? `https://www.toynbeehall.org.uk${data.route}` : undefined;

  return <main id="main" className={`bi bi-brand-page bi-article-page bi-resource-page ${brandFont.variable}`}>
    <div className="bi-section bi-section-pageBanner">
      <BrandPageBanner tone="cream" eyebrow={data.category ?? parent.label} title={data.title} intro={intro} image={data.image ?? bannerImageFor(data.route ?? data.slug)}>
        {(data.author || data.publishedAt) && <p className="bi-article-meta">
          {data.publishedAt && <time dateTime={data.publishedAt}>{formatDate(data.publishedAt)}</time>}
          {data.author && <span>By {data.author}</span>}
        </p>}
      </BrandPageBanner>
    </div>

    <div className="bi-section bi-wrap bi-article-section">
      <nav className="bi-breadcrumbs" aria-label="Breadcrumb"><ol>
        <li><a href="/">Home</a></li>
        <li><a href={parent.href}>{parent.label}</a></li>
        <li aria-current="page">{data.title}</li>
      </ol></nav>

      <div className={data.blocks.length && downloads ? 'bi-article-layout' : 'bi-article-layout bi-article-layout-single'}>
        <article className="bi-article-body">
          {data.blocks.map((block, i) => <BrandBlockRenderer block={block} key={`${block.type}-${i}`}/>)}
          {!data.blocks.length && downloads}
          {original && <p><a className="bi-button bi-button-navy" href={original}>View the original resource</a></p>}
          <div className="bi-article-foot"><a className="bi-back-link" href={parent.href}>Back to {parent.label.toLowerCase()}</a></div>
        </article>
        {data.blocks.length > 0 && downloads && <aside className="bi-article-aside" aria-label="Downloads">{downloads}</aside>}
      </div>
    </div>

    {data.related?.length ? <div className="bi-section bi-wrap"><BrandBlockRenderer block={{ type: 'relatedContent', heading: 'Related resources', items: data.related }}/></div> : null}
  </main>;
}

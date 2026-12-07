import type { ListingPageContent } from '../content/types';
import site from '../content/site.json';
import { brandFont } from '../app/brand-font';
import BrandBlockRenderer, { BrandPageBanner } from './BrandBlockRenderer';
import ListingResults from './ListingResults';
import { bannerImageFor } from './PageBanner';
import '../app/brand-inventory.css';

const labels = { news: 'News', blogs: 'Blogs', events: 'Events', resources: 'Resources', category: 'Stories' };

/* A listing page (news and blogs, events, resources or a category archive) with the brand split banner and search */
export default function ListingPageTemplate({ data }: { data: ListingPageContent }) {
  return <main id="main" className={`bi bi-brand-page listing-page listing-${data.listingType} ${brandFont.variable}`}>
    <div className="bi-section bi-section-pageBanner">
      <BrandPageBanner tone="cream" eyebrow={site.shared.pageEyebrow} title={data.title} intro={data.intro} image={bannerImageFor(data.route ?? data.slug)}/>
    </div>
    <section className="bi-section bi-wrap listing-content" aria-label={`${labels[data.listingType]} listing`}>
      <ListingResults data={data}/>
    </section>
    {data.blocks?.map((block, i) => <div className="bi-section bi-wrap" key={`${block.type}-${i}`}><BrandBlockRenderer block={block}/></div>)}
  </main>;
}

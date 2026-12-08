import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import BrandBlockRenderer from '../components/BrandBlockRenderer';
import homepage from '../content/homepage.json';
import type { HomePageContent } from '../content/types';
import { brandFont } from './brand-font';
import { homeMetadata, organisationJsonLd } from '../content/seo';
import type { Metadata } from 'next';
import './brand-inventory.css';

const data = homepage as HomePageContent;

/* Rebuilt every five minutes, so the What's on timetable moves on as sessions finish */
export const revalidate = 300;

export const metadata: Metadata = homeMetadata;

// Blocks that run the full window width; their content still lines up with the page width.
const fullWindow = new Set(['hero', 'splitBanner', 'newsletterSignup', 'reportChapter']);

/* The homepage, rendered with the brand guidelines blocks from /brand-content-block-inventory/. */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}/>
      <SiteHeader overlay/>
      <main id="main" className={`bi bi-home ${brandFont.variable}`}>
        {data.blocks.map((block, index) => <div className={`bi-section bi-section-${block.type}${fullWindow.has(block.type) ? '' : ' bi-wrap'}`} key={`${block.type}-${index}`}>
          <BrandBlockRenderer block={block} pageTitle={index === 0}/>
        </div>)}
      </main>
      <SiteFooter/>
    </>
  );
}

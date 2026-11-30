import type { Metadata } from 'next';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import BrandBlockRenderer from '../../components/BrandBlockRenderer';
import homepage from '../../content/homepage.json';
import type { CardGridBlock, ContentBlock, Media } from '../../content/types';
import { brandFont } from '../brand-font';
import '../brand-inventory.css';

export const metadata: Metadata = {
  title: 'Awards section options | Toynbee Hall',
  robots: { index: false, follow: false },
};

/* Design preview: two treatments for the homepage Awards and recognition cards, built from the live homepage data */
const awards = (homepage.blocks as ContentBlock[]).find((block): block is CardGridBlock => block.type === 'cardGrid' && block.id === 'awards');
const items = awards?.items ?? [];

/* Ceremony photos cropped from the blog post graphics, keyed by card title */
const photos: Record<string, Media> = {
  'Institute of Money Advisers': { src: '/images/awards/ima-innovation-impact.jpg', alt: 'A Debt Free Advice team member holding the Innovation and Impact Award trophy and certificate on stage at the Institute of Money Advisers conference.' },
  'Credit Strategy Collections & Vulnerability Awards': { src: '/images/awards/credit-strategy-double-win.jpg', alt: 'Two Debt Free Advice colleagues in black tie holding their Collections & Vulnerability Awards winner plaques.' },
  'UK Contact Centre Forum Awards': { src: '/images/awards/ukccf-gold.jpg', alt: 'Kay Nkumbula and a Debt Free Advice colleague holding UKCCF Awards 2026 Gold Winner trophies and certificates.' },
  'National Charity Awards': { src: '/images/awards/national-charity-awards.jpg', alt: 'Two Toynbee Hall colleagues holding National Charity Today Awards plaques.' },
};

const wins = items.filter(item => photos[item.title]);
const shortlisted = items.filter(item => !photos[item.title]);

const photoBlock: CardGridBlock = { ...awards!, id: undefined, imageStyle: undefined, columns: undefined, items: wins.map(item => ({ ...item, image: photos[item.title] })) };
const shortlistBlock: CardGridBlock = { type: 'cardGrid', eyebrow: 'Also shortlisted in 2026', columns: 2, items: shortlisted.map(({ image, ...item }) => item) };
const logoBlock: CardGridBlock = { ...awards!, id: undefined };

const options = [
  { id: 'photos', title: 'Ceremony photos for the wins', description: 'The four wins and highly commended awards lead with a photo of the team holding the award, cropped from each blog post’s graphic so its baked-in text is cut away. The two shortlistings have no ceremony photos, so they follow as smaller text cards.' },
  { id: 'logos', title: 'Awarding organisations’ logos (chosen)', description: 'All six cards keep the same layout, with the organiser’s logo on a white plate in place of the trophy icon, in the same way as the funders and partners logos. The dashed plates are placeholders: the official winner and shortlisted badges would come from each organiser’s press kit. This is now used on the homepage.' },
];

export default function AwardOptionsPage() {
  return <>
    <SiteHeader/>
    <main id="main" className={`bi ${brandFont.variable}`}>
      <header className="bi-page-head bi-wrap">
        <p className="bi-label">Design preview</p>
        <h1 className="bi-heading">Awards and recognition options</h1>
        <p className="bi-lead">Two ways to add imagery to the homepage awards cards. The wording and links are the same as <a href="/#awards">the homepage section</a>; only the imagery changes.</p>
        <nav className="bi-index" aria-label="Jump to an option">{options.map((option, i) => <a key={option.id} href={`#${option.id}`}><span>{i + 1}</span>{option.title}</a>)}</nav>
      </header>
      {options.map((option, i) => <section className="bi-group bi-wrap" id={option.id} key={option.id} aria-labelledby={`${option.id}-title`}>
        <span className="bi-rule" aria-hidden="true"/>
        <p className="bi-label">Option {i + 1}</p>
        <h2 className="bi-subhead" id={`${option.id}-title`}>{option.title}</h2>
        <p className="bi-lead">{option.description}</p>
        {option.id === 'photos'
          ? <div className="bi-aw bi-aw-photos"><BrandBlockRenderer block={photoBlock}/><BrandBlockRenderer block={shortlistBlock}/></div>
          : <div className="bi-aw"><BrandBlockRenderer block={logoBlock}/></div>}
      </section>)}
    </main>
    <SiteFooter/>
  </>;
}

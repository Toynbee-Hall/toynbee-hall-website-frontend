import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { BrandPageBanner } from '../../components/BrandBlockRenderer';
import strategy from '../../content/pages/our-strategy.json';
import type { Media } from '../../content/types';
import { brandFont } from '../brand-font';
import '../brand-inventory.css';

export const metadata: Metadata = {
  title: 'Banner design options | Toynbee Hall',
  robots: { index: false, follow: false },
};

/*
 * Design preview: page banner treatments, each shown full width with the Our strategy page's wording.
 * The new options take their cue from people-led charity sites (a large photograph with a short,
 * confident headline) and from editorial annual reports (generous white space, a big headline,
 * wide photographs and bento tiles). Text stays left aligned in every option.
 */
const { eyebrow, title, intro } = strategy;
const photo = (name: string, alt: string): Media => ({ src: `/images/collection/${name}.jpg`, alt });

const photos = {
  together: photo('staff-day-together', 'Colleagues chatting and laughing together over coffee at a Toynbee Hall staff day'),
  team: photo('all-staff-day-team', 'Toynbee Hall staff gathered in front of the building’s red-brick facade for an all-staff group photograph'),
  circle: photo('event-small-group', 'Three people sitting in a circle, talking together at a Toynbee Hall event'),
  advisers: photo('debt-free-advice-advisers', 'A Debt Free Advice adviser talking with a visitor at an information stand'),
  smile: photo('staff-day-smile', 'A smiling colleague listening during a staff day session'),
  discussion: photo('event-discussion', 'A woman speaking during a group discussion at Toynbee Hall'),
  conversation: photo('staff-day-conversation', 'Two colleagues smiling as they talk during a Toynbee Hall staff day'),
};

function Copy({ className = '' }: { className?: string }) {
  return <div className={`bi-bo-copy ${className}`}>
    {eyebrow && <p className="bi-label">{eyebrow}</p>}
    <h3>{title}</h3>
    <p className="bi-bo-intro">{intro}</p>
  </div>;
}

const Img = ({ image, className = '' }: { image: Media; className?: string }) =>
  <figure className={`bi-bo-media ${className}`}><img src={image.src} alt={image.alt}/></figure>;

const options: { id: string; title: string; description: string; best: string; banner: ReactNode }[] = [
  {
    id: 'full-bleed', title: 'Full-bleed photograph (chosen: top-level pages)',
    description: 'One photograph of real people fills the width of the window. A soft navy shade behind the lower left keeps the large white headline and intro readable, and a short orange rule leads into the title.',
    best: 'Now used on the top-level pages: About us, Help and Advice, What’s on, Our Community Centre, Our research, Support us and Venue hire. Set with "banner": "full-bleed".',
    banner: <div className="bi-bo-real"><BrandPageBanner eyebrow={eyebrow} title={title} intro={intro} image={photos.together} variant="full-bleed" headingLevel={3}/></div>,
  },
  {
    id: 'headline-first', title: 'Headline first, wide photograph',
    description: 'The title and intro sit on white with plenty of space around them, followed by a wide, panoramic photograph across the page width. Calm and editorial; the words land first.',
    best: 'Best for strategy, reports and About pages, where the message matters more than the picture.',
    banner: <header className="bi-bo bi-bo-headline">
      <div className="bi-bo-inner"><Copy/></div>
      <div className="bi-bo-inner"><Img image={photos.team}/></div>
    </header>,
  },
  {
    id: 'split', title: 'Split, photograph to the edge (chosen: default)',
    description: 'A half-and-half banner: the copy on the orange tint, the photograph running at full height to the edge of the window. No frames or shadows, so the photo does the work.',
    best: 'Now the default banner on every other brand page.',
    banner: <div className="bi-bo-real"><BrandPageBanner eyebrow={eyebrow} title={title} intro={intro} image={photos.circle} variant="split" headingLevel={3}/></div>,
  },
  {
    id: 'tile', title: 'Photograph with an overlapping tile',
    description: 'A large photograph across the page width, with a white tile holding the title and intro overlapping its lower edge. The orange headline and grey intro keep full contrast without shading the photo.',
    best: 'Best for service pages such as Debt advice and Housing, where a photo of the service in action helps.',
    banner: <header className="bi-bo bi-bo-tile">
      <div className="bi-bo-inner">
        <Img image={photos.advisers}/>
        <Copy className="bi-bo-tile-card"/>
      </div>
    </header>,
  },
  {
    id: 'bento', title: 'Bento tiles',
    description: 'An orange title tile beside three photographs of different sizes, like a photo mosaic. It shows the range of people and activity in one glance; the white headline is large enough for orange.',
    best: 'Best for section landing pages that cover several activities: About us, Community centre, Research.',
    banner: <header className="bi-bo bi-bo-bento">
      <div className="bi-bo-inner bi-bo-bento-grid">
        <Copy className="bi-bo-bento-title"/>
        <Img image={photos.smile} className="bi-bo-bento-a"/>
        <Img image={photos.discussion} className="bi-bo-bento-b"/>
        <Img image={photos.conversation} className="bi-bo-bento-c"/>
      </div>
    </header>,
  },
  {
    id: 'text', title: 'Text only (chosen: informational pages)',
    description: 'A generous orange-tint band with the label, a large orange title and the intro. No photograph, so pages never fall back on an unrelated stock image.',
    best: 'Now used on policies, the sitemap, accessibility, consent and confirmation pages. Set with "banner": "text".',
    banner: <div className="bi-bo-real"><BrandPageBanner eyebrow={eyebrow} title={title} intro={intro} variant="text" headingLevel={3}/></div>,
  },
];

export default function BannerOptionsPage() {
  return <>
    <SiteHeader/>
    <main id="main" className={`bi ${brandFont.variable}`}>
      <header className="bi-page-head bi-wrap">
        <p className="bi-label">Design preview</p>
        <h1 className="bi-heading">Page banner options</h1>
        <p className="bi-lead">Ways to open a page, each shown full width with the wording from <a href="/about-us/our-strategy/">Our strategy</a> and photography from the Toynbee Hall collection. Options 1, 3 and 6 are now the site’s page banners; 2, 4 and 5 are kept as alternatives. Text stays left aligned throughout.</p>
        <nav className="bi-index" aria-label="Jump to a banner option">{options.map((option, i) => <a key={option.id} href={`#${option.id}`}><span>{i + 1}</span>{option.title}</a>)}</nav>
      </header>
      {options.map((option, i) => <section className="bi-bo-option" id={option.id} key={option.id} aria-labelledby={`${option.id}-title`}>
        <div className="bi-wrap bi-bo-option-head">
          <span className="bi-rule" aria-hidden="true"/>
          <p className="bi-label">Option {i + 1}</p>
          <h2 className="bi-subhead" id={`${option.id}-title`}>{option.title}</h2>
          <p>{option.description}</p>
          <p className="bi-small">{option.best}</p>
        </div>
        {option.banner}
      </section>)}
    </main>
    <SiteFooter/>
  </>;
}

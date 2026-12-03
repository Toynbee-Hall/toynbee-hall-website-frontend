import images from '../content/page-banner-images.json';
import { displayExcerpt } from '../content/excerpts';
import site from '../content/site.json';
import type { StandardPageContent } from '../content/types';
import PageBannerMedia from './PageBannerMedia';

type BannerContent = Pick<StandardPageContent, 'slug' | 'route' | 'title' | 'intro' | 'image'> & {
  variant: 'watermark' | 'frame';
  eyebrow?: string;
  headingLevel?: 1 | 4;
};

const sectionImages = images.sections
  .flatMap(({ paths, image }) => paths.map(path => ({ path, image })))
  .sort((a, b) => b.path.length - a.path.length);

/** The section photograph for a route (from content/page-banner-images.json), for pages without their own */
export function bannerImageFor(route: string) {
  const path = '/' + route.split('/').filter(Boolean).join('/');
  return sectionImages.find(section => path === section.path || path.startsWith(section.path + '/'))?.image ?? images.default;
}

export default function PageBanner({ slug, route, title, intro, image, variant, eyebrow = site.shared.pageEyebrow, headingLevel = 1 }: BannerContent) {
  const fallback = bannerImageFor(route ?? slug);
  const photo = image ?? fallback;
  const summary = displayExcerpt(intro, true);
  const Heading = headingLevel === 4 ? 'h4' : 'h1';

  return <header className={`page-hero page-hero-${variant}`}>
    <div className={`banner-layout banner-layout-${variant} page-hero-inner`}>
      <div className="banner-layout-copy">
        <p className="banner-layout-label">{eyebrow}</p>
        <Heading>{title}</Heading>
        {summary && <p>{summary}</p>}
      </div>
      <PageBannerMedia key={photo.src} image={photo} fallback={fallback}/>
    </div>
  </header>;
}

import homepage from './homepage.json';
import advice from './pages/free-advice.json';
import contact from './pages/contact-us.json';
import housing from './pages/audit-0446-housing.json';
import education from './pages/audit-0513-more-than-just-education.json';
import support from './pages/support-us.json';
import about from './pages/about-us.json';
import impact from './pages/audit-0382-our-impact.json';
import communityServices from './pages/audit-0409-community-services.json';
import debtAdvice from './pages/audit-0415-debt-advice.json';
import ashbeeHall from './pages/audit-0440-the-ashbee-hall.json';
import gifts from './pages/audit-0456-leave-a-gift-in-your-will.json';
import play from './pages/audit-0495-play.json';
import whatsOn from './pages/whats-on.json';
import type { ContentBlock } from './types';

/*
 * Inventory examples are read from the live page data wherever a page uses the pattern, so the
 * style guide and both inventories always show the current wording, images and links. Change the
 * block on its page and every example updates. Only patterns no page uses yet have sample content here.
 */
const blocksOf = (page: { blocks: unknown[] }) => page.blocks as ContentBlock[];

const housingIntro = blocksOf(housing).find(block => block.type === 'longForm');
const educationResources = blocksOf(education).find(block => block.type === 'resourceList');

const home = blocksOf(homepage);
const aboutBlocks = blocksOf(about);
const adviceBlocks = blocksOf(advice);
const hero = home.find(block => block.type === 'hero');
const newsletter = home.find(block => block.type === 'newsletterSignup');
const venue = home.find(block => block.type === 'imageText');
const clientQuotes = adviceBlocks.find(block => block.type === 'quoteGrid');

const awards = home.find(block => block.type === 'cardGrid' && block.id === 'awards');

export const editorialExamples = {
  connectedSteps: {
    type: 'steps',
    variant: 'connected',
    heading: 'Find the right advice',
    steps: [
      { title: 'Choose a topic', body: 'Start with the advice area that best matches your question.', icon: '/images/advice-icons/topic-outline.svg' },
      { title: 'Check what support is available', body: 'Read what the service covers and who it can help.', icon: '/images/advice-icons/support-outline.svg' },
      { title: 'Get in touch', body: 'Use the contact route for that service.', icon: '/images/advice-icons/contact-outline.svg', link: { label: 'Explore advice services', href: '/free-advice/' } },
    ],
  },
  editorialQuote: {
    type: 'quote',
    variant: 'editorial',
    quote: 'I want people to know that there’s help out there, however hard you think it is.',
    attribution: 'Debt Free Advice client',
  },
} satisfies Record<string, ContentBlock>;

/** The homepage venue feature (editorial photo feature) */
export const editorialImage = venue;

export const inventoryExamples: Record<string, ContentBlock | undefined> = {
  ...editorialExamples,
  editorialImage,
  hero: hero && { ...hero, link: { label: 'I am looking for…', href: '/#looking-for' } },
  pathways: adviceBlocks.find(block => block.type === 'cardGrid'),
  homepagePathways: home.find(block => block.type === 'cardGrid' && block.variant === 'pathways'),
  image: venue && {
    ...venue,
    variant: undefined,
    heading: 'Hire our venue',
    headingAccent: undefined,
    imagePosition: 'left',
  },
  captionedImage: {
    type: 'imageGallery',
    heading: 'Community Centre activities',
    images: [
      {
        src: '/images/live-site/community.jpg',
        alt: 'Community Centre participants holding up colourful artwork',
        caption: 'Artwork made together at the Community Centre.',
      },
      {
        src: '/images/live-site/yoga.jpg',
        alt: 'A group taking part in seated exercise at the Community Centre',
        caption: 'Seated exercise at the Community Centre.',
      },
    ],
  },
  cards: blocksOf(support).find(block => block.type === 'cardGrid'),
  values: aboutBlocks.find(block => block.type === 'cardGrid' && block.imageStyle === 'icon'),
  statement: home.find(block => block.type === 'statement'),
  splitBanner: venue && venue.type === 'imageText' ? {
    type: 'splitBanner',
    eyebrow: venue.eyebrow,
    heading: `${venue.heading} ${venue.headingAccent ?? ''}`.trim(),
    body: 'Our Grade II listed building in East London is available to hire for conferences, seminars, receptions, training sessions, weddings and celebrations.',
    image: venue.images[0],
    link: venue.link,
  } : undefined,
  stats: blocksOf(impact).find(block => block.type === 'impactStats'),
  listing: home.find(block => block.type === 'newsList'),
  quote: clientQuotes?.type === 'quoteGrid' ? { type: 'quote', quote: clientQuotes.items[1].quote, attribution: clientQuotes.items[1].name } : undefined,
  quotes: clientQuotes,
  /* The housing advice page opens with plain paragraphs, shown here as a rich text section */
  rich: housingIntro?.type === 'longForm' ? {
    type: 'richText',
    heading: 'How housing advice works',
    paragraphs: housingIntro.sections.flatMap(section => (section.type === 'paragraph' ? [section.text] : [])),
  } : undefined,
  steps: blocksOf(debtAdvice).find(block => block.type === 'steps'),
  eligibility: adviceBlocks.find(block => block.type === 'infoPanel'),
  callout: blocksOf(communityServices).find(block => block.type === 'callout'),
  contact: blocksOf(contact).find(block => block.type === 'contactRoutes'),
  accordion: blocksOf(gifts).find(block => block.type === 'accordion'),
  schedule: {
    type: 'schedule',
    heading: 'Example weekly schedule',
    intro: 'Sample rows show how a timetable is presented.',
    rows: [
      { day: 'Monday', time: '11am', activity: 'Yoga', audience: 'Over 50s', location: 'Community Centre' },
      { day: 'Friday', time: '2pm', activity: 'Film Club', location: 'Community Centre' },
    ],
  },
  downloads: { type: 'resourceList', heading: 'Research and reports', resources: educationResources?.type === 'resourceList' ? educationResources.resources : [] },
  related: blocksOf(play).find(block => block.type === 'relatedContent'),
  links: adviceBlocks.find(block => block.type === 'linkList'),
  logos: home.find(block => block.type === 'logoGrid'),
  /* The homepage awards and recognition cards, exactly as on the homepage */
  awards: awards?.type === 'cardGrid' ? { ...awards, id: undefined } : undefined,
  donate: {
    type: 'donationAppeal',
    heading: 'Support Toynbee Hall',
    body: 'Help people across East London access advice, practical support and community activities.',
    primaryLink: { label: 'Make a donation', href: '/donate/' },
    secondaryLink: { label: 'Other ways to support us', href: '/support-us/' },
  },
  newsletter: newsletter && { ...newsletter, action: undefined },
  form: aboutBlocks.find(block => block.type === 'enquiryForm'),
  /* Six or more photographs, from the Ashbee Hall gallery */
  mosaicGallery: blocksOf(ashbeeHall).find(block => block.type === 'imageGallery'),
  virtualTour: blocksOf(ashbeeHall).find(block => block.type === 'virtualTour'),
  /* The live two-week Community Centre timetable, as on What's on */
  communityTimetable: blocksOf(whatsOn).find(block => block.type === 'communityTimetable'),
  /* History and heritage: the homepage history section, and the timeline and heritage cards on About us */
  heritageIntro: home.find(block => block.type === 'splitBanner'),
  timeline: aboutBlocks.find(block => block.type === 'timeline'),
  heritageStories: aboutBlocks.find(block => block.type === 'cardGrid' && block.heading === 'Explore our heritage'),
};

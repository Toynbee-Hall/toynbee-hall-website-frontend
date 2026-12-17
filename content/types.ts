export type Link = { label: string; href: string };

/** Media items always carry alt text; use an empty string only for decorative images. */
/** focalPoint is a CSS object-position, such as "50% 25%", that keeps faces in view when the image is cropped */
export type Media = { src: string; alt: string; caption?: string; credit?: string; focalPoint?: string };
export type TintTheme = 'orange' | 'jade' | 'blue' | 'yellow';

export type RichTextBlock = { type: 'richText'; heading?: string; headingAccent?: string; paragraphs: string[] };
export type LongFormBlock = {
  type: 'longForm';
  sections: Array<
    | { type: 'heading'; level?: 2 | 3; text: string }
    | { type: 'paragraph'; text: string; links?: Array<{ text: string; href: string }> }
    | { type: 'list'; ordered?: boolean; items: string[] }
    | { type: 'image'; image: Media }
    | { type: 'quote'; quote: string; attribution?: string }
  >;
};
export type LinkListBlock = { type: 'linkList'; heading?: string; items: { label: string; href: string; description?: string }[] };
export type QuoteBlock = { type: 'quote'; variant?: 'editorial'; quote: string; attribution?: string; image?: Media };
/** Several short quotes side by side, each with the person's name underneath and optional context (role, service) and portrait */
export type QuoteGridBlock = {
  type: 'quoteGrid'; id?: string; eyebrow?: string; heading?: string; intro?: string;
  /** Brand pages: centre the heading and intro above the quotes */
  align?: 'center';
  items: { quote: string; name: string; detail?: string; image?: Media }[];
};
/** A location: heading, address and link beside an OpenStreetMap embed centred on the marker (no cookies or API key) */
export type MapBlock = {
  type: 'map'; id?: string; eyebrow?: string; heading: string; intro?: string; address?: string[];
  latitude: number; longitude: number;
  /** Names the map for screen readers, such as "Map showing Toynbee Hall on Commercial Street" */
  mapTitle: string;
  link?: Link;
  /** Outline an area instead of marking a point: [latitude, longitude] pairs in order, drawn as a red line on a still OpenStreetMap map */
  outline?: [number, number][];
  /** Names the red line in the key under the map, such as "City of London boundary" */
  outlineLabel?: string;
};
/** A 3D virtual tour: heading and intro above a photograph with a large "3D tour" badge, which loads the tour in the page when clicked */
export type VirtualTourBlock = {
  type: 'virtualTour'; id?: string; eyebrow?: string; heading: string; intro?: string;
  /** A wide photograph of the space shown before the tour starts */
  image: Media;
  /** The tour's share link, such as https://my.matterport.com/show/?m=… */
  tourUrl: string;
  /** Names the tour frame for screen readers, such as "3D virtual tour of Toynbee Hall" */
  tourTitle: string;
};
/**
 * A form from another service (such as Microsoft Forms). By default (`display: 'panel'`) a tinted panel lists what the
 * form asks for (`asks`) and a `note`, with a button (`link`) that opens the form in a new tab, because the service's own
 * styling and scrolling clash with the page. `display: 'frame'` shows `src` (the embed address, https only) in a frame
 * `height` pixels tall instead, with `link` under it.
 */
export type FormEmbedBlock = {
  type: 'formEmbed'; id?: string; eyebrow?: string; heading: string; intro?: string;
  src: string; title: string; height?: number; link?: Link;
  display?: 'panel' | 'frame'; asks?: string[]; note?: string;
  /** A link to how the details are used, shown under the frame */
  privacy?: Link;
};
export type CalloutBlock = { type: 'callout'; heading: string; body: string; link?: Link; /** Brand pages: centre the copy and action */ align?: 'center' };
export type HeroBlock = {
  type: 'hero'; variant?: 'full-bleed'; eyebrow?: string; headingLines: string[]; body?: string; image?: Media;
  /** Keep the heading for screen readers and search only, so the hero shows just its video or image and buttons (brand blocks only) */
  headingHidden?: boolean;
  /** Muted looping background video; `image` is its poster and fallback (required for the video to show). Rendered by the brand blocks only */
  /** `sources` are smaller encodings (such as AV1 WebM, with codecs in `type`) offered before `src`, which every browser can play */
  video?: { src: string; type?: string; sources?: { src: string; type: string }[] };
  /** Pathway cards shown as translucent glass panels over the bottom of the video or photograph, under a visible label (brand blocks only) */
  pathways?: { label: string; items: CardGridBlock['items'] };
  /** The assistant's question box as a glass panel over the video, above the pathways (brand blocks only) */
  assistant?: SiteAssistantSettings;
  link?: Link; secondaryLink?: Link;
};
export type CardGridBlock = {
  type: 'cardGrid'; variant?: 'pathways'; id?: string; eyebrow?: string; heading?: string; headingAccent?: string; intro?: string; numbered?: boolean;
  columns?: 2 | 3;
  /** 'icon': compact graphics in roundels. 'logo': an organisation's logo or badge on a white plate above white cards. 'photo': a tall photograph above white cards (brand blocks only) */
  imageStyle?: 'icon' | 'logo' | 'photo';
  /** 'scroll': one row of cards that scrolls sideways, with previous and next buttons (brand blocks only) */
  layout?: 'scroll';
  /** Brand pages: centre the heading and intro above the cards */
  align?: 'center';
  /** `more`: longer text, such as a biography, folded away under a summary button (for cards without a link) */
  items: { title: string; description?: string; href?: string; linkLabel?: string; theme?: TintTheme; image?: Media; meta?: string; more?: { summary: string; paragraphs: string[] } }[];
};
export type SplitBannerBlock = {
  type: 'splitBanner'; eyebrow?: string; heading: string; body?: string; image: Media;
  imagePosition?: 'left' | 'right';
  /** 'yellow', 'orange-tint' and 'blue-tint' (tint panels), 'light-blue' (light blue panel) and 'white' (white panel with the photograph set in the page) are rendered by the brand blocks only */
  theme?: 'orange' | 'navy' | 'yellow' | 'orange-tint' | 'blue-tint' | 'light-blue' | 'white'; link?: Link;
};
export type StatementBlock = { type: 'statement'; eyebrow?: string; heading: string; paragraphs?: string[]; link?: Link };
export type NewsListBlock = {
  type: 'newsList'; variant?: 'editorial'; eyebrow?: string; heading: string; headingAccent?: string; allLink?: Link; readLabel: string;
  items: { title: string; href: string; summary: string; image: Media; category?: string; date?: string; byline?: string; theme?: 'orange' | 'blue' }[];
};
export type ImageTextBlock = {
  type: 'imageText'; variant?: 'editorial'; eyebrow?: string; heading: string; headingAccent?: string;
  paragraphs: string[]; images: Media[]; imagePosition?: 'left' | 'right'; link?: Link;
};
export type NewsletterSignupBlock = {
  type: 'newsletterSignup'; eyebrow?: string; heading: string; paragraphs: string[];
  privacy?: { text: string; link: Link }; instructions?: string;
  fields: { name: string; label: string; type: 'email' | 'text'; required?: boolean; autoComplete?: string }[];
  submitLabel: string; action?: string; fallbackLink?: Link;
  /** A key in `newsletter.lists` in content/site.json: the Dotdigital list to add people to, through /api/newsletter */
  list?: string; successMessage?: string; failureMessage?: string;
};
/** The "I'm looking for…" assistant, answered by the CustomGPT agent through /api/assistant (components/SiteAssistant.tsx) */
export type SiteAssistantBlock = { type: 'siteAssistant'; eyebrow?: string; heading: string; intro?: string } & SiteAssistantSettings;
/** What the assistant says and shows: shared by the `siteAssistant` block and the homepage hero's `assistant` */
export type SiteAssistantSettings = {
  inputLabel: string; placeholder?: string; submitLabel: string;
  /** Each suggestion is shown and asked as the same text, or shown as `label` and asked as `question`. Without them, the homepage hero uses its pathway card titles */
  suggestionsLabel?: string; suggestions?: (string | { label: string; question: string })[];
  assistantName: string; thinkingLabel: string; sourcesLabel: string; restartLabel: string;
  failureMessage: string; disclaimer?: { text: string; link?: Link };
  /** The question box's placeholder once the visitor has asked something (default: `placeholder`) */
  followUpPlaceholder?: string;
  /** The accessible name of the homepage dialog's close button (default "Close") */
  closeLabel?: string;
};
/** A drop-down choice: shown and sent as the same text, or shown as `label` and sent as `value` */
export type FieldOption = string | { label: string; value: string };
/**
 * An enquiry form. `hubspot` sends the answers to a HubSpot form (field `name`s are the HubSpot internal names);
 * `action` posts the form to an address instead; with neither, the fields are greyed out and `fallbackLink` shows.
 */
export type EnquiryFormBlock = {
  type: 'enquiryForm'; eyebrow?: string; heading: string; action?: string;
  /** Shown above the form; a blank line starts a new paragraph, and `introLinks` turn phrases in it into links */
  intro?: string; introLinks?: Array<{ text: string; href: string }>;
  hubspot?: {
    portalId: string; formId: string; region?: string;
    /** The HubSpot form's consent settings: the processing notice shown above the button, and an optional marketing tick box */
    consent?: { processingText: string; communications?: { subscriptionTypeId: number; label: string } };
  };
  submitLabel: string; successMessage?: string; failureMessage?: string; privacy?: Link; fallbackLink?: Link;
  fields: Array<{ name: string; label: string; type: 'text' | 'email' | 'tel' | 'date' | 'textarea' | 'select' | 'checkbox'; required?: boolean; options?: FieldOption[]; hint?: string }>;
};
export type LogoGridBlock = { type: 'logoGrid'; label: string; heading?: string; logos: Media[] };
export type GalleryBlock = { type: 'imageGallery'; heading?: string; intro?: string; images: Media[] };
export type ImpactStatsBlock = {
  type: 'impactStats'; eyebrow?: string; heading: string; intro?: string;
  stats: { value: string; label: string; detail?: string; source?: Link }[];
};
export type StepsBlock = {
  type: 'steps'; variant?: 'connected'; eyebrow?: string; heading: string; intro?: string;
  steps: { title: string; body: string; icon?: string; link?: Link; time?: string }[];
};
export type InfoPanelBlock = {
  type: 'infoPanel'; theme?: 'blue' | 'orange' | 'jade'; heading: string;
  paragraphs?: string[]; items?: string[]; link?: Link;
};
export type ContactRoutesBlock = {
  type: 'contactRoutes'; heading?: string;
  contacts: { name: string; description?: string; email?: string; phone?: string; address?: string; hours?: string; link?: Link }[];
};
export type ScheduleBlock = {
  type: 'schedule'; heading: string; intro?: string; updated?: string;
  rows: { day: string; time: string; activity: string; audience?: string; location?: string; booking?: Link }[];
};
export type Resource = { title: string; href: string; summary?: string; format?: string; fileSize?: string; date?: string; cover?: Media };
export type ResourceListBlock = { type: 'resourceList'; heading: string; intro?: string; resources: Resource[] };
export type AccordionBlock = { type: 'accordion'; heading?: string; items: { title: string; body: string; paragraphs?: string[]; links?: Link[] }[] };
export type DonationAppealBlock = {
  type: 'donationAppeal'; eyebrow?: string; heading: string; body: string; impact?: string;
  primaryLink: Link; secondaryLink?: Link;
};
/**
 * A quick donation panel: one-off or monthly, suggested amounts with an impact line each, your own amount and Gift Aid.
 * `action` is the secure payment page; the chosen `amount` and `frequency` are added to its address.
 * In `submitLabel` and `giftAid`, {amount} is the chosen amount and {withGiftAid} that amount plus 25%.
 * A frequency's `amountParam` (such as Blackbaud's `onetimeamt` or `rgamt`) replaces `amount` and `frequency` in the address.
 */
export type DonationFormBlock = {
  type: 'donationForm'; id?: string; eyebrow?: string; heading: string; intro?: string; image?: Media;
  frequencies: { id: string; label: string; legend?: string; submitLabel: string; defaultAmount?: number; amountParam?: string; amounts: { value: number; impact?: string }[] }[];
  otherLabel?: string; giftAid?: string; action: string; note?: string; secondaryLink?: Link;
};
/**
 * The donation provider's own secure form, embedded in the page (Blackbaud Raiser's Edge NXT donation forms).
 * `blackbaud` holds the values from the provider's standard form embed code (`environment` is the container's `data-svc-id`); `failureMessage` and `fallbackLink` show if it can't load.
 */
export type DonationEmbedBlock = {
  type: 'donationEmbed'; id?: string; eyebrow?: string; heading: string; intro?: string;
  blackbaud: { environment?: string; envId: string; formId: string; zone: string };
  /** Other Blackbaud forms the visitor can switch to (for example a one-off PayPal form), shown as a toggle above the form */
  primaryLabel?: string; primaryNote?: string; choiceLegend?: string;
  alternatives?: { id: string; label: string; note?: string; formId: string; environment?: string }[];
  /** Versions of the main form shown in its place when the page address has `param` (for example a recurring-first form for `rgamt`) */
  variants?: { param: string; formId: string; environment?: string }[];
  failureMessage: string; fallbackLink?: Link;
};
/** Milestones on a horizontal, swipeable timeline. `dateTime` is a machine-readable year for single dates. */
export type TimelineBlock = {
  type: 'timeline'; id?: string; eyebrow?: string; heading: string; intro?: string; link?: Link;
  items: { date: string; dateTime?: string; title: string; body: string; image?: Media }[];
};
export type RelatedContentBlock = {
  type: 'relatedContent'; heading?: string;
  items: { title: string; href: string; summary?: string; image?: Media; type?: string }[];
};

/*
 * Report blocks (brand pages only): an interactive, scrolling report such as an impact report.
 * A sticky contents bar links to pillar dividers and numbered chapters, which animate as they scroll into view.
 */
/** Sticky chapter navigation with a reading progress line. Each `href` is a `#id` of a pillar or chapter on the page */
export type ReportContentsBlock = { type: 'reportContents'; label: string; items: Link[] };
/** A full-window colour band introducing a group of chapters, with a very large headline */
export type ReportPillarBlock = {
  type: 'reportPillar'; id: string; eyebrow?: string; heading: string; body?: string;
  theme?: 'orange' | 'jade' | 'navy'; links?: Link[];
};
export type ReportTheme = 'white' | 'orange-tint' | 'blue-tint' | 'yellow-tint' | 'jade-tint' | 'navy';
/** One chapter of a report: numbered, on a full-window colour, with animated statistics */
export type ReportChapterBlock = {
  type: 'reportChapter'; id: string; number?: string; eyebrow?: string; area?: string; heading: string;
  /** A line-drawn icon (an SVG under /images/report-icons/) shown large in the chapter's corner instead of `number`, in the chapter's rule colour */
  icon?: string;
  theme?: ReportTheme; paragraphs?: string[]; image?: Media; imagePosition?: 'left' | 'right';
  /** 'drawing': show the image whole and larger, with its white paper blended into the chapter colour, for engravings and pencil drawings */
  imageStyle?: 'drawing';
  /** A short line that fills with colour as it scrolls into view */
  highlight?: string;
  /** `countFrom` sets where a count starts (default 0), for example to count back to a year */
  stats?: { value: string; label: string; countFrom?: number }[];
  /** Short case studies or sub-sections in their own panels */
  stories?: { heading: string; paragraphs: string[] }[];
  quote?: { quote: string; name: string };
  /** A process shown as connected steps, such as how research reaches decision-makers */
  flow?: { title: string; body: string }[];
  /** A ruled list, such as awards (title) and who gave them (detail), or the parts of an approach */
  list?: { title: string; detail?: string; href?: string }[];
  link?: Link;
};

/** Our model for change, told on scroll: three stages in a line move into a cycle, added steps pop into it, then the centre appears inside it (brand pages only) */
export type ChangeModelBlock = {
  type: 'changeModel'; id: string; eyebrow?: string; heading: string; intro?: string;
  /** Exactly three stages, each marked by a `letter` (A, B, C, in an orange roundel) or an `icon` (an SVG used as a mask) */
  stages: { title: string; body: string; letter?: string; icon?: string }[];
  /** Steps that pop into the cycle once it has formed, each placed after the stage at index `after`, in an outlined roundel */
  added?: { title: string; body: string; after: number; icon?: string }[];
  centre: { title: string; body?: string };
  /** Shown below once the centre appears */
  caption?: string;
};

/**
 * Homepage "What's on at Toynbee Hall": the next Community Centre sessions from the live Team Screen feed (`feed`),
 * advice topics with icons, and a venue hire card.
 */
export type WhatsOnBlock = {
  type: 'whatsOn'; id?: string; heading: string;
  community: { heading: string; feed: string; count?: number; link: Link; unavailable?: string; closures?: CentreClosure[] };
  advice: { heading: string; items: { label: string; href: string; icon: string }[]; link: Link };
  hire: { heading: string; text: string; image: Media; link: Link };
};
/**
 * The two-week Community Centre timetable on /whats-on/, from the live Team Screen `feed`: week tabs, the days with
 * sessions, joining details and off-site locations beside each activity, then `help` and a print button.
 */
export type CommunityTimetableBlock = {
  type: 'communityTimetable'; id?: string; heading: string; feed: string;
  /** `{days}` becomes the weekdays with sessions in the fortnight, such as "Mondays, Wednesdays and Thursdays"; `{fortnightly}` becomes `fortnightlyNote` when any session runs every other week */
  intro?: string; fortnightlyNote?: string;
  /** Locations inside Toynbee Hall; the first is the usual one and isn't repeated, and any other location is shown as off-site */
  onSiteLocations?: string[];
  help?: string; printLabel?: string; unavailable: string; fallbackLink?: Link;
  closures?: CentreClosure[];
};
/** Dates when the whole Community Centre is closed, such as the holidays: no sessions show from `from` to `to` (inclusive), and `notice` shows until `to` has passed */
export type CentreClosure = { from: string; to: string; notice: string };
export type ContentBlock =
  | ReportContentsBlock | ReportPillarBlock | ReportChapterBlock
  | RichTextBlock | LongFormBlock | LinkListBlock | QuoteBlock | QuoteGridBlock | CalloutBlock | HeroBlock
  | CardGridBlock | StatementBlock | NewsListBlock | ImageTextBlock | NewsletterSignupBlock
  | LogoGridBlock | EnquiryFormBlock | GalleryBlock | ImpactStatsBlock | StepsBlock | InfoPanelBlock
  | ContactRoutesBlock | ScheduleBlock | ResourceListBlock | AccordionBlock
  | DonationAppealBlock | DonationFormBlock | DonationEmbedBlock | FormEmbedBlock | RelatedContentBlock | SplitBannerBlock | TimelineBlock | MapBlock | VirtualTourBlock | ChangeModelBlock | WhatsOnBlock | CommunityTimetableBlock | SiteAssistantBlock;

/**
 * Fields shared by every page record. `noindex` keeps a page (such as a form completion step) out of search results and the sitemaps.
 * `hidden` takes a page off the site while it is being reviewed: it is not built, its address returns Page not found, and listings and the sitemap leave it out.
 */
export type PageMeta = { noindex?: boolean; hidden?: boolean };

export type StandardPageContent = PageMeta & {
  template?: 'standard'; slug: string; route?: string; aliases?: string[]; title: string; intro: string;
  image?: Media; layout?: 'default' | 'full-width'; pageCta?: Link | null; blocks: ContentBlock[];
};
export type ArticlePageContent = PageMeta & {
  template: 'article'; slug: string; route?: string; aliases?: string[]; title: string; intro?: string;
  category?: string; publishedAt?: string; updatedAt?: string; author?: string; image?: Media;
  blocks: ContentBlock[]; related?: RelatedContentBlock['items'];
};
export type EventPageContent = PageMeta & {
  template: 'event'; slug: string; route?: string; aliases?: string[]; title: string; intro?: string; image?: Media;
  startsAt?: string; endsAt?: string; dateLabel?: string; timeLabel?: string; venue?: string;
  bookingStatus?: string; bookingLink?: Link; blocks: ContentBlock[];
};
export type ResourcePageContent = PageMeta & {
  template: 'resource'; slug: string; route?: string; aliases?: string[]; title: string; intro?: string;
  category?: string; publishedAt?: string; author?: string; image?: Media;
  downloads: Resource[]; blocks: ContentBlock[]; related?: RelatedContentBlock['items'];
};
export type ListingPageContent = PageMeta & {
  template: 'listing'; slug: string; route?: string; aliases?: string[]; title: string; intro?: string;
  listingType: 'news' | 'blogs' | 'events' | 'resources' | 'category';
  categories?: string[]; pageSize?: number;
  items: Array<{ title: string; href: string; summary?: string; image?: Media; category?: string; date?: string; author?: string; location?: string; format?: string }>;
  blocks?: ContentBlock[];
};
/** Page banner styles for brand pages: 'split' (default), 'full-bleed' for top-level pages, 'text' for informational pages without a photograph */
export type BannerStyle = 'split' | 'full-bleed' | 'text';
/** Background of the split and text banners: the orange tint (default on brand pages) or the cream (yellow) tint */
export type BannerTone = 'orange' | 'cream';
/** A page built only from the brand inventory blocks, with the brand page banner (see /brand-content-block-inventory/) */
export type BrandPageContent = PageMeta & {
  template: 'brand'; slug: string; route?: string; aliases?: string[]; title: string; intro: string;
  eyebrow?: string; image: Media; banner?: BannerStyle; bannerTone?: BannerTone; blocks: ContentBlock[];
};
export type PageContent = BrandPageContent | StandardPageContent | ArticlePageContent | EventPageContent | ResourcePageContent | ListingPageContent;
export type HomePageContent = { blocks: ContentBlock[] };

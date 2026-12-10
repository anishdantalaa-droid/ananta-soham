/**
 * THE ANANTA SOHAM — the one file to edit.
 *
 * Brand, domain, contact details, enquiry handling, services and the whole
 * portfolio live here. Pages read everything from this file.
 *
 * Photos: each `file` is a name in src/assets/portfolio/ (e.g. "p05-1" →
 * src/assets/portfolio/p05-1.jpg). To swap in an original photo, replace the
 * .jpg with the same name, or add a new file and point `file` at it.
 * docs/ASSET-MAP.md lists where every photo came from in the PDF.
 */

export const SITE = {
  name: 'The Ananta Soham',
  brandLine: 'Rooted in every ritual. Crafted for eternity.',
  description:
    'The Ananta Soham is a design-led wedding and events studio in Hyderabad, founded by Anuhya and Sonu Reddy. Weddings, Haldi, Mehendi, Sangeet, Cocktail, Engagement and private celebrations.',
  city: 'Hyderabad',

  /**
   * The registered domain, with https:// and no trailing slash,
   * e.g. 'https://theanantasoham.com'. Leave empty until it is registered:
   * canonical URLs and absolute social-sharing links switch on when it is set.
   */
  domain: 'https://www.theanantasoham.com',

  contact: {
    email: 'theanantasoham@gmail.com',
    instagram: {
      handle: '@theanantasoham',
      url: 'https://www.instagram.com/theanantasoham/',
    },
    people: [
      { name: 'Anuhya', role: 'Co-founder', phone: '+91 90001 96082' },
      { name: 'Sonu Reddy', role: 'Co-founder', phone: '+91 90001 96083' },
    ],
  },

  /**
   * Enquiry form.
   * - endpoint empty → the form opens the visitor's email app with the enquiry
   *   filled in and addressed to contact.email (labelled on the page), and
   *   offers WhatsApp as a second option.
   * - endpoint set → the form POSTs JSON to it and shows a thank-you message.
   *   Works with Formspree ('https://formspree.io/f/xxxxxxx'),
   *   Web3Forms ('https://api.web3forms.com/submit', plus accessKey) or
   *   FormSubmit ('https://formsubmit.co/ajax/theanantasoham@gmail.com').
   */
  enquiry: {
    endpoint: '',
    accessKey: '', // Web3Forms only
    whatsappTo: '+91 90001 96082', // which co-founder receives WhatsApp enquiries
  },
};

export const EVENT_TYPES = [
  'Wedding',
  'Haldi / Mehendi',
  'Sangeet',
  'Cocktail',
  'Engagement',
  'Pellikuthuru',
  'Birthday',
  'Baby shower',
  'Intimate gathering',
  'Corporate gathering',
  'Something else',
];

/** Page 4 of the portfolio, grouped. */
export const SERVICES = [
  {
    title: 'Design & styling',
    intro: 'The look and feeling of the day, from the first idea to the last petal.',
    items: ['Event décor & styling', 'Concept development & design', 'Themed & personalised setups'],
  },
  {
    title: 'Planning & coordination',
    intro: 'The structure behind the celebration, so the family can be present in it.',
    items: [
      'Event planning & coordination',
      'Venue sourcing',
      'Vendor coordination',
      'Intimate & private celebrations',
    ],
  },
  {
    title: 'Guest experience',
    intro: 'What your guests taste, keep and remember.',
    items: ['Catering', 'Photography', 'Return favours & guest experiences'],
  },
];

export const CELEBRATIONS = [
  'Weddings',
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Cocktail',
  'Engagements',
  'Birthdays',
  'Baby showers',
  'Intimate gatherings',
  'Corporate gatherings',
];

export type Photo = {
  file: string;
  alt: string;
  /** CSS object-position for crops, e.g. '50% 40%'. Defaults to centre. */
  focus?: string;
};

export type Gallery = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  /** Colour swatches shown on the portfolio page, sampled from the PDF. */
  palette: string[];
  /** Index into photos used as the featured image. */
  featured: number;
  photos: Photo[];
  /** Set to false to hide a gallery without deleting it. */
  published: boolean;
  /** Portfolio PDF page, for reference. */
  pdfPage: number;
};

export const GALLERIES: Gallery[] = [
  {
    slug: 'wedding-crimson-chandeliers',
    category: 'Wedding',
    title: 'Crimson drapes & chandeliers',
    summary: 'Red drapery, clusters of chandeliers, hanging florals and warm gold light.',
    palette: ['#8f0920', '#c74f1d', '#ffffff'],
    featured: 4,
    published: true,
    pdfPage: 5,
    photos: [
      { file: 'p05-1', alt: 'Strands of white and green florals with marigold accents hanging against red drapery' },
      { file: 'p05-2', alt: 'Mandap beneath clusters of crystal chandeliers and a red draped ceiling' },
      { file: 'p05-3', alt: 'Carved temple-style façade lit in warm amber, with a red and white draped entrance' },
      { file: 'p05-4', alt: 'Gilded carved mandap framed by hanging garlands and warm uplighting' },
      { file: 'p05-5', alt: 'The hall from the guest seating: red draped ceiling, chandeliers and the mandap beyond' },
    ],
  },
  {
    slug: 'wedding-garden-mandap',
    category: 'Wedding',
    title: 'A garden mandap after dark',
    summary: 'An outdoor ceremony among trees, with foliage, candlelight and brass-toned details.',
    palette: ['#cdaa66', '#5b781b', '#cb587d'],
    featured: 3,
    published: true,
    pdfPage: 6,
    photos: [
      { file: 'p06-1', alt: 'Welcome sign set among brass lamps, an antique side table and white florals at night' },
      { file: 'p06-2', alt: 'Carved stone-style backdrop with foliage, a brass figure and floral arrangements' },
      { file: 'p06-3', alt: 'Brass Krishna figure surrounded by blue, pink and white blooms' },
      { file: 'p06-4', alt: 'Open-air mandap under trees at dusk, lit by rows of candles and hanging lights' },
      { file: 'p06-5', alt: 'Bride in a pink sari beside brass pillars, with the groom in the foreground', focus: '50% 30%' },
    ],
  },
  {
    slug: 'wedding-daylight-garlands',
    category: 'Wedding',
    title: 'Daylight & pink garlands',
    summary: 'A daytime ceremony in pink and white florals with hanging garlands.',
    palette: ['#cb587d', '#72834e', '#ffffff'],
    featured: 4,
    published: true,
    pdfPage: 7,
    photos: [
      { file: 'p07-1', alt: 'Brass vase with a pink rose on a banana leaf, with a coconut, mangoes and petals' },
      { file: 'p07-2', alt: 'Pillar wrapped in hanging jasmine and pink rose garlands' },
      { file: 'p07-3', alt: 'Welcome sign framed in pink florals beside purple and white arrangements' },
      { file: 'p07-4', alt: 'Curtain of cream and pink garland strands' },
      { file: 'p07-5', alt: 'Daylight mandap under a pergola with hanging florals and silver seating' },
    ],
  },
  {
    slug: 'wedding-rose-canopy',
    category: 'Wedding',
    title: 'The rose canopy',
    summary: 'A floral canopy of red roses, deep red draping and an illuminated mandap.',
    palette: ['#8f0920', '#d0aa65', '#ffffff'],
    featured: 4,
    published: true,
    pdfPage: 8,
    photos: [
      { file: 'p08-1', alt: 'Canopy of hanging red roses and white florals over a gold-lit mandap' },
      { file: 'p08-2', alt: 'Red rose clusters suspended above walls of white florals' },
      { file: 'p08-3', alt: 'Red draped ceiling gathered around a central chandelier above the mandap' },
      { file: 'p08-4', alt: 'Illuminated mandap under deep red draping, edged with greenery' },
      { file: 'p08-5', alt: 'Mandap with gold carved pillars and red draping, with dried grasses in the foreground' },
    ],
  },
  {
    slug: 'sangeet-black-ivory-arches',
    category: 'Sangeet',
    title: 'Arches in black & ivory',
    summary: 'Black, olive and ivory, with illuminated arches and white florals.',
    palette: ['#030403', '#d4d8ce', '#72834e'],
    featured: 4,
    published: true,
    pdfPage: 9,
    photos: [
      { file: 'p09-1', alt: 'Magazine-cover style welcome board with white florals and mirror balls at night' },
      { file: 'p09-2', alt: 'Row of illuminated arches with white florals on a glossy black floor' },
      { file: 'p09-3', alt: 'Black-draped round tables and clear chairs under the trees' },
      { file: 'p09-4', alt: 'Blush curved sofa with black cushions, framed by white florals and mirror balls on a checkered floor' },
      { file: 'p09-5', alt: 'The illuminated arch stage with a base of white florals' },
    ],
  },
  {
    slug: 'cocktail-champagne-gold',
    category: 'Cocktail',
    title: 'Champagne & pampas',
    summary: 'Champagne gold, sculptural arches, pampas grass and dramatic lighting.',
    palette: ['#d8bb83', '#95783c', '#7d7235'],
    featured: 3,
    published: true,
    pdfPage: 10,
    photos: [
      { file: 'p10-1', alt: 'Entrance arch of champagne drapes, pampas grass and blooms' },
      { file: 'p10-2', alt: 'The hall in low light, with chandeliers and a gold-lit stage' },
      { file: 'p10-3', alt: 'Sculptural arches and columns with pampas and palm arrangements' },
      { file: 'p10-4', alt: 'Stage of champagne arches beneath a crystal chandelier' },
      { file: 'p10-5', alt: 'The stage under dramatic spotlighting' },
    ],
  },
  {
    slug: 'engagement-ivory-greenery',
    category: 'Engagement',
    title: 'Ivory, greenery & carved wood',
    summary: 'Ivory walls, greenery and jasmine against dark carved wooden screens.',
    palette: ['#ffffff', '#764043', '#928a47'],
    featured: 3,
    published: true,
    pdfPage: 11,
    photos: [
      { file: 'p11-1', alt: 'Blush welcome sign on an easel beside white florals in a brass bowl' },
      { file: 'p11-2', alt: 'Ivory trellis wall hung with hoops of green parrots and jasmine' },
      { file: 'p11-3', alt: 'Framed photographs and yellow petals on a carved wooden table' },
      { file: 'p11-4', alt: 'Backdrop of carved dark wood screens, jasmine garlands and potted greenery' },
      { file: 'p11-5', alt: 'Brass urns with greenery in front of carved wooden doors' },
    ],
  },
  {
    slug: 'pellikuthuru-green-berry',
    category: 'Pellikuthuru',
    title: 'Berry blooms on green',
    summary: 'A green backdrop, berry-toned florals and a traditional garland entrance.',
    palette: ['#8ea16a', '#cb587d', '#6d2b46'],
    featured: 4,
    published: true,
    pdfPage: 12,
    photos: [
      { file: 'p12-1', alt: 'Pink, white and berry-toned florals in brass vases' },
      { file: 'p12-2', alt: 'Green backdrop hung with jasmine strands, berry blooms and leaves' },
      { file: 'p12-3', alt: 'Round table dressed in ivory with gold chairs' },
      { file: 'p12-4', alt: 'Traditional entrance hung with marigold and rose garlands', focus: '50% 35%' },
      { file: 'p12-5', alt: 'Green backdrop with a cane bench, palm leaves and berry florals' },
    ],
  },
  {
    slug: 'haldi-mehendi-pastel-garden',
    category: 'Haldi / Mehendi',
    title: 'A pastel garden',
    summary: 'A pastel canopy, blush florals and bougainvillea in a garden setting.',
    palette: ['#9e95cb', '#d97f93', '#a1d2e5'],
    featured: 3,
    published: true,
    pdfPage: 13,
    photos: [
      { file: 'p13-1', alt: 'Welcome sign among purple florals beside a white sculpted tree' },
      { file: 'p13-2', alt: 'Bougainvillea arch around a blush monogram backdrop' },
      { file: 'p13-3', alt: 'Ice gola cart with a striped canopy' },
      { file: 'p13-4', alt: 'Blush monogram backdrop on the lawn with brass bowls and blooms' },
      { file: 'p13-5', alt: 'Lilac, white and blue fabric canopy over garden seating' },
    ],
  },
  {
    slug: 'haldi-mehendi-marigold',
    category: 'Haldi / Mehendi',
    title: 'Marigold & banana leaf',
    summary: 'Marigold, banana-leaf green and multicoloured draping.',
    palette: [],
    featured: 4,
    published: true,
    pdfPage: 14,
    photos: [
      { file: 'p14-1', alt: 'Banana-leaf backdrop with a blush chair and yellow florals' },
      { file: 'p14-2', alt: 'Multicoloured fabric drapes over a lounge seating area' },
      { file: 'p14-3', alt: 'Pastel striped canopy radiating from a central frame' },
      { file: 'p14-4', alt: 'Wall of marigold strands behind a brass bowl' },
      { file: 'p14-5', alt: 'Banana-leaf wall with a jasmine-garlanded doorway and brass lamps' },
    ],
  },
  {
    slug: 'birthday-lilac-wonderland',
    category: 'Birthday',
    title: 'A lilac wonderland',
    summary: 'Lilac, blush pink and playful installations for a child’s birthday.',
    palette: ['#9e95cb', '#c68196', '#ffffff'],
    featured: 4,
    published: true,
    pdfPage: 15,
    photos: [
      { file: 'p15-1', alt: 'Lilac and pink balloons with a clear bubble balloon and paper butterflies' },
      { file: 'p15-2', alt: 'Fairy-themed welcome board under fairy lights' },
      { file: 'p15-3', alt: 'Outdoor tables in blush with lilac chair sashes' },
      { file: 'p15-4', alt: 'Pink playhouse installation with balloons and florals' },
      { file: 'p15-5', alt: 'Stage with mushroom, rainbow and arch installations under fairy lights' },
    ],
  },
];

/** Home page: hero image and the selected-work order (gallery slugs). */
export const HOME = {
  hero: { gallery: 'wedding-garden-mandap', photo: 3, focus: '50% 55%' },
  // `photo` (optional) picks a photo index; otherwise the gallery's featured one.
  selected: [
    { gallery: 'wedding-crimson-chandeliers' },
    { gallery: 'sangeet-black-ivory-arches', photo: 0 },
    { gallery: 'cocktail-champagne-gold', photo: 2 },
    { gallery: 'pellikuthuru-green-berry' },
    { gallery: 'haldi-mehendi-pastel-garden' },
    { gallery: 'birthday-lilac-wonderland' },
  ] as { gallery: string; photo?: number }[],
};

// ——— helpers (no need to edit below) ———
export const published = () => GALLERIES.filter((g) => g.published);
export const bySlug = (slug: string) => GALLERIES.find((g) => g.slug === slug)!;
export const digits = (phone: string) => phone.replace(/[^\d]/g, '');
export const telHref = (phone: string) => `tel:+${digits(phone)}`;
export const waHref = (phone: string, text = '') =>
  `https://wa.me/${digits(phone)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export interface SnapshotMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: 'code' | 'layers' | 'cart' | 'terminal' | 'workflow' | 'plug' | 'shield';
  span?: 'wide' | 'normal';
}

export type ProjectFilter =
  | 'All'
  | 'SaaS & AI'
  | 'WordPress & CMS'
  | 'eCommerce'
  | 'Financial'
  | 'Healthcare';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  filterTags: Exclude<ProjectFilter, 'All'>[];
  visualDirection: string;
  liveUrl: string;
  displayUrl: string;
  previewImage: string;
  fullPageImage: string;
  alt: string;
  featured?: boolean;
  shortDescription: string;
  contribution: string;
  contributionVerified: boolean;
  technologies: string[];
  techVerified: boolean;
  highlights: string[];
}

export interface ArchiveProject {
  name: string;
  url: string;
  displayUrl: string;
  scope: string;
  category: string;
}

export type TechCategory =
  | 'All'
  | 'Development'
  | 'WordPress'
  | 'Dynamic'
  | 'eCommerce'
  | 'AI & Automation'
  | 'CRM & Integration'
  | 'Performance';

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, 'All'>;
  glyph: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  department?: string;
  location: string;
  period: string;
  periodEditable?: boolean;
  summary: string;
  responsibilities: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  verified: boolean;
}

// ============================================================
// PERSONAL PROFILE — Edit your details in one central file
// ============================================================
export const PROFILE = {
  brandName: 'Nihal Thamid',
  fullLegalName: 'H.M.F Al Nihal Thamid Noshin',
  domain: 'https://nihalthamid.com',
  displayDomain: 'nihalthamid.com',
  roleLine: 'Full-Stack WordPress Developer | Web Engineer | AI & Automation Enthusiast',
  eyebrow: 'Full-Stack Web Developer',
  tagline: 'Engineering Digital Experiences. Building Smarter Businesses.',
  heroHeadline: 'Building Digital Experiences That Move Businesses Forward.',
  heroSupport:
    'I transform ideas into powerful digital experiences through modern web development, scalable WordPress architecture, eCommerce solutions, and intelligent automation.',
  intro:
    "I'm Nihal Thamid, a versatile web developer specializing in WordPress engineering, dynamic website architecture, eCommerce development, API integrations, and intelligent business automation. I build scalable digital experiences that help businesses grow.",
  location: 'Dhaka, Bangladesh',
  email: 'hnihalthamid@gmail.com',
  phone: '+880 1781-056106',
  portraitAsset: `${import.meta.env.BASE_URL}assets/nihal-portrait.webp`,
  // Optional: add public/assets/nihal-workspace.webp and set to `${import.meta.env.BASE_URL}assets/nihal-workspace.webp`
  workspaceAsset: '',
  cvAsset: `${import.meta.env.BASE_URL}assets/nihal-thamid-cv.pdf`,
  cvDownloadName: 'Nihal-Thamid-CV.pdf',
  social: {
    github: 'https://github.com/NihalThamid',
    linkedin: 'https://linkedin.com/in/nihalthamid',
    website: 'https://nihalthamid.com',
    fiverr: '', // Owner: add Fiverr URL when ready
  },
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
  ],
  education: [
    {
      institution: 'United International University',
      program: 'Department of Computer Science & Engineering (CSE)',
      location: 'Dhaka',
    },
    {
      institution: 'R.C.C.I Public School & College',
      program: 'HSC — Science (GPA 4.50, 2016)',
      location: 'Rangpur',
    },
    {
      institution: 'R.C.C.I Public School & College',
      program: 'SSC — Science (GPA 4.25, 2014)',
      location: 'Rangpur',
    },
  ],
  certification: {
    title: 'Full Stack Web Development',
    provider: 'Shikhbe Shobai',
    detail: '10-month intensive program',
  },
};

// ============================================================
// SECTION 6 — PROFESSIONAL SNAPSHOT (Editable verified facts)
// ============================================================
export const SNAPSHOT_METRICS: SnapshotMetric[] = [
  {
    id: 'exp',
    value: '3+ Years',
    label: 'WordPress Development Experience',
    detail: 'Agency & corporate web delivery',
  },
  {
    id: 'ecom',
    value: 'WooCommerce & Shopify',
    label: 'eCommerce Development',
    detail: 'Custom stores & product architecture',
  },
  {
    id: 'intl',
    value: 'International',
    label: 'Client Projects',
    detail: 'Remote collaboration across time zones',
  },
  {
    id: 'ai',
    value: 'AI & Automation',
    label: 'Workflow Engineering',
    detail: 'APIs, n8n, Make & OpenAI integrations',
  },
];

// ============================================================
// SECTION 8 — CORE EXPERTISE (7 Interactive Service Cards)
// ============================================================
export const CORE_EXPERTISE: ExpertiseItem[] = [
  {
    id: 'wordpress',
    index: '01',
    title: 'WordPress Engineering',
    description:
      'Custom WordPress websites, theme development, plugin customization, Gutenberg blocks, and advanced maintainable functionality built for long-term scale.',
    tags: ['Custom Themes', 'Plugins', 'Gutenberg', 'Elementor', 'Hooks & Filters'],
    icon: 'code',
    span: 'wide',
  },
  {
    id: 'dynamic',
    index: '02',
    title: 'Dynamic Website Architecture',
    description:
      'Structured content systems using custom post types, taxonomies, dynamic templates, custom queries, and filterable listings.',
    tags: ['ACF', 'CPT', 'JetEngine', 'Crocoblock', 'JetSmartFilters'],
    icon: 'layers',
    span: 'normal',
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'eCommerce Development',
    description:
      'High-converting online storefronts with customized product architectures, checkout refinements, and seamless catalog experiences.',
    tags: ['WooCommerce', 'Shopify', 'Store Customization', 'Catalog UX'],
    icon: 'cart',
    span: 'normal',
  },
  {
    id: 'fullstack',
    index: '04',
    title: 'Frontend & Backend Engineering',
    description:
      'Responsive, accessible interfaces and clean server-side logic translating design briefs into crisp production code.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'AJAX', 'PHP'],
    icon: 'terminal',
    span: 'normal',
  },
  {
    id: 'automation',
    index: '05',
    title: 'AI & Workflow Automation',
    description:
      'Connecting websites with intelligent pipelines that eliminate manual tasks, enrich leads, and automate recurring business workflows.',
    tags: ['n8n', 'Make', 'Zapier', 'OpenAI API'],
    icon: 'workflow',
    span: 'normal',
  },
  {
    id: 'crm-api',
    index: '06',
    title: 'CRM & API Integration',
    description:
      'Two-way data syncing between web platforms, marketing CRMs, external REST APIs, and event-driven webhooks.',
    tags: ['HubSpot', 'GoHighLevel', 'REST API', 'Webhooks'],
    icon: 'plug',
    span: 'normal',
  },
  {
    id: 'performance',
    index: '07',
    title: 'Performance & Security',
    description:
      'Hardening websites against downtime and threats while improving Core Web Vitals, caching layers, technical SEO indexing, and CDN delivery.',
    tags: ['Cloudflare', 'Core Web Vitals', 'Technical SEO', 'Wordfence', 'Caching'],
    icon: 'shield',
    span: 'wide',
  },
];

// ============================================================
// SECTION 9 — SELECTED PROJECTS (Real Screenshots)
// ============================================================
export const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'SaaS & AI',
  'WordPress & CMS',
  'eCommerce',
  'Financial',
  'Healthcare',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexora-toolpilot',
    index: '01',
    name: 'NEXORA ToolPilot',
    category: 'AI Tools Directory / SaaS / Affiliate Platform',
    filterTags: ['SaaS & AI'],
    visualDirection: 'Purple, modern, technology-focused',
    liveUrl: 'https://nexora-toolpilot.onrender.com/',
    displayUrl: 'nexora-toolpilot.onrender.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/nexora-toolpilot-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/nexora-toolpilot.webp`,
    alt: 'NEXORA ToolPilot homepage screenshot showing AI tools discovery hero and purple SaaS platform layout',
    featured: true,
    shortDescription:
      'A modern SaaS and AI tools discovery platform designed for comparing software features, pricing tiers, free plans, and workflow stacks side by side.',
    contribution:
      'Editable: Confirm exact engineering scope, frontend/backend ownership, and platform architecture.',
    contributionVerified: false,
    technologies: ['Web App', 'UI Architecture', 'Directory & Filtering', 'Comparison Flows'],
    techVerified: false,
    highlights: [
      'Featured software taxonomy & searchable directory structure',
      'Side-by-side comparison matrix for AI, WordPress, and automation tools',
      'Editorial guides, deals, and partner referral workflow pages',
    ],
  },
  {
    id: 'purebullion',
    index: '02',
    name: 'PureBullion',
    category: 'Financial Intelligence / Digital Platform',
    filterTags: ['Financial', 'WordPress & CMS'],
    visualDirection: 'Premium dark interface with gold accents',
    liveUrl: 'https://purebullion.com/',
    displayUrl: 'purebullion.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/purebullion-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/purebullion.webp`,
    alt: 'PureBullion homepage screenshot showing dark financial intelligence dashboard with gold accents',
    shortDescription:
      'Financial intelligence platform uniting market research, stock screening, curated news, watchlists, and investor community messaging in a refined dark interface.',
    contribution:
      'Verified from CV: Custom theme development. Built the financial pre-launch website featuring embedded market charts, market clocks, countdown displays, FAQ sections, and waitlist form interface.',
    contributionVerified: true,
    technologies: ['WordPress', 'Custom Theme', 'JavaScript', 'CSS3', 'Embedded Market Data'],
    techVerified: true,
    highlights: [
      'Custom-engineered dark & gold visual theme system',
      'Embedded market intelligence charts, clocks, and interactive FAQ',
      'Responsive conversion sections including membership & waitlist flows',
    ],
  },
  {
    id: 'tone-keyboard',
    index: '03',
    name: 'Tone Keyboard',
    category: 'Communication Technology / SaaS',
    filterTags: ['SaaS & AI'],
    visualDirection: 'Minimal editorial layout with refined typography',
    liveUrl: 'https://tonekeyboard.ch/',
    displayUrl: 'tonekeyboard.ch',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/tone-keyboard-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/tone-keyboard.webp`,
    alt: 'Tone Keyboard homepage screenshot showing Swiss privacy-first virtual keyboard landing page',
    shortDescription:
      'Product website for a Swiss privacy-first communication layer offering deterministic, context-aware tone suggestions inside mobile keyboards.',
    contribution:
      'Editable: Confirm exact engineering, responsive implementation, or CMS build role.',
    contributionVerified: false,
    technologies: ['Responsive Web', 'Editorial Typography', 'Multilingual (EN/ES/AR)', 'Performance'],
    techVerified: false,
    highlights: [
      'Multilingual support across English, Spanish, and Arabic (RTL-ready)',
      'Structured editorial hierarchy articulating privacy & architecture',
      'Clean comparison tables and public documentation directory',
    ],
  },
  {
    id: 'cyril-callister',
    index: '04',
    name: 'Cyril Callister Foundation',
    category: 'Museum / Heritage / eCommerce',
    filterTags: ['eCommerce', 'WordPress & CMS'],
    visualDirection: 'Bold red, white, and editorial layout',
    liveUrl: 'https://cyrilcallisterfoundation.org/',
    displayUrl: 'cyrilcallisterfoundation.org',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/cyril-callister-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/cyril-callister.webp`,
    alt: 'Cyril Callister Foundation museum website screenshot featuring bold red editorial layout and online shop',
    shortDescription:
      'Heritage museum and online shop celebrating the inventor of Vegemite in Beaufort, Victoria — combining visitor planning, events, tours, and merchandise eCommerce.',
    contribution:
      'Editable: Confirm exact WordPress/WooCommerce build, migration, or customization scope.',
    contributionVerified: false,
    technologies: ['WordPress', 'WooCommerce', 'Events & Tours', 'Responsive Layout'],
    techVerified: false,
    highlights: [
      'Integrated online Museum Shop with product listings & add-to-cart flow',
      'Event booking highlights, group tour information, and visitor guide',
      'Bold high-contrast red & yellow visual identity faithful to the museum',
    ],
  },
  {
    id: 'venice-of-the-east',
    index: '05',
    name: 'Venice of the East Gems & Jewelry',
    category: 'B2B Jewelry / Corporate Website',
    filterTags: ['WordPress & CMS', 'eCommerce'],
    visualDirection: 'Luxury, clean, high-trust B2B presentation',
    liveUrl: 'https://veniceoftheeast.kinsta.cloud/',
    displayUrl: 'veniceoftheeast.kinsta.cloud',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/venice-of-the-east-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/venice-of-the-east.webp`,
    alt: 'Venice of the East B2B fine jewelry manufacturer website screenshot',
    shortDescription:
      'Corporate showcase for a B2B fine jewelry manufacturer specializing in colored gemstones, CAD modeling, casting, and custom production collections.',
    contribution:
      'Editable: Confirm exact WordPress implementation, layout development, or optimization scope.',
    contributionVerified: false,
    technologies: ['WordPress', 'Custom Sections', 'Performance Optimization', 'Kinsta Hosting'],
    techVerified: false,
    highlights: [
      'Refined luxury presentation of craftsmanship & four-step process',
      'Clear B2B capabilities showcase covering CAD, metals, and sourcing',
      'Clean responsive photography grids tailored for international buyers',
    ],
  },
  {
    id: 'mitogenesis-health',
    index: '06',
    name: 'Mitogenesis Health',
    category: 'Healthcare / Professional Website',
    filterTags: ['Healthcare', 'WordPress & CMS'],
    visualDirection: 'Clean, calm, purple and white healthcare system',
    liveUrl: 'https://mitogenesis.health/',
    displayUrl: 'mitogenesis.health',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/mitogenesis-health-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/mitogenesis-health.webp`,
    alt: 'Mitogenesis Health integrative medicine clinic website screenshot in purple and white',
    shortDescription:
      'Integrative medicine clinic website based in Scottsdale, featuring categorized treatments, condition pathways, educational publishing, and patient portal access.',
    contribution:
      'Verified from CV: Built categorized treatment and condition pages, nested navigation, article publishing, testimonial sections, enquiry links, and external patient portal access.',
    contributionVerified: true,
    technologies: ['WordPress', 'Dynamic Content', 'Nested Navigation', 'Technical SEO'],
    techVerified: true,
    highlights: [
      'Categorized treatment & condition hierarchy with clear patient navigation',
      'Editorial article publishing system (MitoChronicles) and affiliations',
      'Direct enquiry routing and seamless external patient portal integration',
    ],
  },
  {
    id: 'baywise',
    index: '07',
    name: 'Baywise',
    category: 'Financial Services / Tax & Bookkeeping',
    filterTags: ['Financial', 'WordPress & CMS'],
    visualDirection: 'Deep navy hero with clean light editorial sections and mint/pastel UI widgets',
    liveUrl: 'https://thebaywise.com/',
    displayUrl: 'thebaywise.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/baywise-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/baywise.webp`,
    alt: 'Baywise homepage screenshot showing dark navy hero for tax preparation, bookkeeping, and digital marketing services in El Sobrante, CA',
    shortDescription:
      'Bilingual (English & Spanish) website for a full-service tax preparation, bookkeeping, and digital marketing firm in El Sobrante, California — featuring IRS correspondence guidance, customer reviews, virtual tax prep options, and FAQs.',
    contribution:
      'Editable: Confirm exact WordPress/web development scope and custom implementation details.',
    contributionVerified: false,
    technologies: ['Responsive Web', 'Bilingual (EN/ES)', 'Lead Generation', 'Technical SEO'],
    techVerified: false,
    highlights: [
      'High-contrast dark navy hero paired with custom financial dashboard graphics',
      'Dedicated service architecture for Tax Preparation, Bookkeeping, and Digital Marketing',
      'Google Reviews carousel, remote consultation CTAs, and structured FAQ accordion',
    ],
  },
  {
    id: 'lounge-lizard',
    index: '08',
    name: 'Lounge Lizard',
    category: 'Digital Agency / Web Design & Marketing',
    filterTags: ['WordPress & CMS', 'eCommerce'],
    visualDirection: 'Bold coral-red, charcoal photography, and editorial agency layout',
    liveUrl: 'https://www.loungelizard.com/',
    displayUrl: 'loungelizard.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/lounge-lizard-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/lounge-lizard.webp`,
    alt: 'Lounge Lizard homepage screenshot showing bold coral-red and dark agency hero for New York web design and digital marketing',
    shortDescription:
      'High-impact agency website for New York web design and digital marketing firm Lounge Lizard — presenting custom WordPress, Shopify, and Magento development, SEO/GEO marketing services, featured case studies, client testimonials, and insights.',
    contribution:
      'Editable: Confirm exact WordPress/web development scope and custom implementation details.',
    contributionVerified: false,
    technologies: ['WordPress', 'Custom Sections', 'Technical SEO', 'Performance'],
    techVerified: false,
    highlights: [
      'Bold coral-red split hero with layered photography and agency metrics band',
      'Interactive 6-step delivery accordion, featured work carousel, and FAQ module',
      'Dedicated portfolio showcase, partner marquee, testimonials, and insights hub',
    ],
  },
  {
    id: 'centrainet',
    index: '09',
    name: 'CentrAINet',
    category: 'Cloud Security / AI & Automation Platform',
    filterTags: ['SaaS & AI', 'WordPress & CMS'],
    visualDirection: 'Deep dark navy with electric cyan and subtle crimson-accented cards',
    liveUrl: 'https://centrainet.com/',
    displayUrl: 'centrainet.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/centrainet-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/centrainet.webp`,
    alt: 'CentrAINet homepage screenshot showing dark enterprise cloud security and intelligent automation hero in navy and cyan',
    shortDescription:
      'Enterprise cloud security and intelligent automation platform website featuring Azure and AWS cloud architecture services, landing zone implementation, DevOps & integration, AI productivity agents, blog insights, and consultation booking.',
    contribution:
      'Editable: Confirm exact WordPress/web development scope and custom implementation details.',
    contributionVerified: false,
    technologies: ['Responsive Web', 'UI Architecture', 'Lead Generation', 'Technical SEO'],
    techVerified: false,
    highlights: [
      'Dark-first enterprise hero with electric cyan highlights and consultation CTAs',
      'Structured consulting pillars (01–04) and 6-card cloud & AI solutions showcase',
      'Resource blog grid, interactive carousel, and detailed consultation inquiry form',
    ],
  },
  {
    id: 'soundtrack-my-night',
    index: '10',
    name: 'Soundtrack My Night',
    category: 'Interactive Web App / Wedding Music Quiz SaaS',
    filterTags: ['SaaS & AI', 'WordPress & CMS'],
    visualDirection: 'Dark obsidian theme with magenta-to-purple gradient accents and romantic wedding photography',
    liveUrl: 'https://soundtrackmynight.com/',
    displayUrl: 'soundtrackmynight.com',
    previewImage: `${import.meta.env.BASE_URL}assets/projects/soundtrack-my-night-preview.webp`,
    fullPageImage: `${import.meta.env.BASE_URL}assets/projects/soundtrack-my-night.webp`,
    alt: 'Soundtrack My Night homepage screenshot showing dark wedding playlist quiz SaaS hero with pink and purple accents',
    shortDescription:
      'Interactive wedding playlist generator and music quiz platform created by Ireland’s DJ & SAX® — guiding couples through a 60-second vibe quiz to receive personalized Spotify playlist suggestions, entrance songs, and first-dance ideas.',
    contribution:
      'Editable: Confirm exact WordPress/web development scope and quiz/playlist integration details.',
    contributionVerified: false,
    technologies: ['Responsive Web', 'Interactive Quiz Flow', 'Lead Generation', 'Technical SEO'],
    techVerified: false,
    highlights: [
      'High-converting dark hero with sunset wedding photography and quiz CTAs',
      '3-step playlist workflow, award badges, couple testimonials, and playlist slider',
      'Free vs. Full playlist pricing comparison, creator story card, and FAQ accordion',
    ],
  },
];

// Additional delivered projects (portfolio & verified CV archive)
export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    name: 'Beekman 1802',
    url: 'https://beekman1802.com/',
    displayUrl: 'beekman1802.com',
    scope: 'Shopify eCommerce storefront for goat-milk skincare, bath, and body care collections with product lines and direct-to-consumer shopping flows.',
    category: 'eCommerce · Shopify',
  },
  {
    name: 'Porter & York',
    url: 'https://porterandyork.com/',
    displayUrl: 'porterandyork.com',
    scope: 'Online butcher shop and direct-to-consumer eCommerce storefront featuring hand-cut prime beef, heritage pork, lamb, chicken, and seafood delivery.',
    category: 'eCommerce',
  },
  {
    name: 'Aus Air Conditioners',
    url: 'https://www.ausairconditioners.com.au/',
    displayUrl: 'ausairconditioners.com.au',
    scope: 'Australian online air conditioning warehouse offering split, multi-head, and ducted systems from major brands with sizing calculators and Australia-wide delivery.',
    category: 'eCommerce · Retail',
  },
  {
    name: 'GreenLeaf Commercial Cleaning',
    url: 'https://greenleafcleaningservices.com/',
    displayUrl: 'greenleafcleaningservices.com',
    scope: 'Eco-friendly commercial cleaning website based in Edinburgh, Scotland covering hotel housekeeping, office cleaning, retail deep cleans, and linen/laundry services.',
    category: 'Commercial Services',
  },
  {
    name: 'LifeWave — 4wardhealth',
    url: 'https://www.lifewave.com/4wardhealth',
    displayUrl: 'lifewave.com/4wardhealth',
    scope: 'Wellness product website with browsing by wellness need, campaign sections, and shopping catalogue CTAs.',
    category: 'Health & Wellness',
  },
  {
    name: 'Glow Dailey',
    url: 'https://glowdailey.com',
    displayUrl: 'glowdailey.com',
    scope: 'Skincare eCommerce storefront with product collections, bundles, add-to-cart controls, ratings, and journal.',
    category: 'eCommerce',
  },
  {
    name: 'Ribbon & Roots',
    url: 'https://ribbonandroots.com',
    displayUrl: 'ribbonandroots.com',
    scope: 'Personalized letter service with one-off and subscription plan selection, cart access, and submission forms.',
    category: 'Subscription & eCommerce',
  },
  {
    name: 'Ruhepunkt Andrea',
    url: 'https://ruhepunkt-andrea.ch',
    displayUrl: 'ruhepunkt-andrea.ch',
    scope: 'German-language counselling website with service process pages, session pricing, and appointment enquiries.',
    category: 'Professional Services',
  },
  {
    name: 'NIAR Global',
    url: 'https://niar-global.shop',
    displayUrl: 'niar-global.shop',
    scope: 'eCommerce storefront with categorized products, search, wishlist, customer sign-in, and recently viewed items.',
    category: 'eCommerce',
  },
  {
    name: 'Elk Grove Dog Poop Removal',
    url: 'https://elkgrovedogpoop.com',
    displayUrl: 'elkgrovedogpoop.com',
    scope: 'Local pet-care service website presenting sanitation services in Elk Grove, California with direct call enquiries.',
    category: 'Local Service',
  },
];

// ============================================================
// SECTION 10 — TECHNOLOGY ECOSYSTEM
// ============================================================
export const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Development',
  'WordPress',
  'Dynamic',
  'eCommerce',
  'AI & Automation',
  'CRM & Integration',
  'Performance',
];

export const TECHNOLOGIES: TechItem[] = [
  // Development
  { name: 'HTML5', category: 'Development', glyph: 'html5' },
  { name: 'CSS3', category: 'Development', glyph: 'css3' },
  { name: 'JavaScript', category: 'Development', glyph: 'javascript' },
  { name: 'PHP', category: 'Development', glyph: 'api' },
  { name: 'jQuery', category: 'Development', glyph: 'javascript' },
  { name: 'AJAX', category: 'Development', glyph: 'api' },

  // WordPress
  { name: 'WordPress', category: 'WordPress', glyph: 'wordpress' },
  { name: 'WooCommerce', category: 'WordPress', glyph: 'woocommerce' },
  { name: 'Gutenberg', category: 'WordPress', glyph: 'wordpress' },
  { name: 'Elementor', category: 'WordPress', glyph: 'wordpress' },
  { name: 'Breakdance', category: 'WordPress', glyph: 'wordpress' },
  { name: 'Divi', category: 'WordPress', glyph: 'wordpress' },
  { name: 'WPBakery', category: 'WordPress', glyph: 'wordpress' },
  { name: 'Avada', category: 'WordPress', glyph: 'wordpress' },

  // Dynamic Development
  { name: 'ACF', category: 'Dynamic', glyph: 'database' },
  { name: 'CPT', category: 'Dynamic', glyph: 'database' },
  { name: 'JetEngine', category: 'Dynamic', glyph: 'database' },
  { name: 'Crocoblock', category: 'Dynamic', glyph: 'database' },
  { name: 'JetSmartFilters', category: 'Dynamic', glyph: 'database' },

  // eCommerce
  { name: 'WooCommerce Stores', category: 'eCommerce', glyph: 'woocommerce' },
  { name: 'Shopify', category: 'eCommerce', glyph: 'shopify' },

  // AI & Automation
  { name: 'n8n', category: 'AI & Automation', glyph: 'automation' },
  { name: 'Make', category: 'AI & Automation', glyph: 'automation' },
  { name: 'Zapier', category: 'AI & Automation', glyph: 'automation' },
  { name: 'OpenAI API', category: 'AI & Automation', glyph: 'openai' },

  // CRM & Integration
  { name: 'HubSpot', category: 'CRM & Integration', glyph: 'api' },
  { name: 'GoHighLevel', category: 'CRM & Integration', glyph: 'api' },
  { name: 'REST API', category: 'CRM & Integration', glyph: 'api' },
  { name: 'Webhooks', category: 'CRM & Integration', glyph: 'automation' },

  // Performance & Infrastructure
  { name: 'Cloudflare', category: 'Performance', glyph: 'cloudflare' },
  { name: 'WP Rocket', category: 'Performance', glyph: 'speed' },
  { name: 'LiteSpeed', category: 'Performance', glyph: 'speed' },
  { name: 'Google Analytics 4', category: 'Performance', glyph: 'speed' },
  { name: 'Google Tag Manager', category: 'Performance', glyph: 'speed' },
];

// ============================================================
// SECTION 11 — PROFESSIONAL EXPERIENCE (Verified from CV)
// ============================================================
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'scaleup',
    role: 'WordPress Developer',
    company: 'Scaleup IT Ltd. / Scaleup Agency — Betopia Group',
    department: 'CMS Department',
    location: 'Mohakhali, Dhaka',
    period: 'Mar 2025 – Present',
    summary:
      'Delivering custom WordPress websites, dynamic architectures, eCommerce builds, API integrations, and performance engineering across international client accounts.',
    responsibilities: [
      'WordPress website development, responsive landing pages, and campaign experiences across healthcare, finance, eCommerce, real estate, and service sectors.',
      'Dynamic website architecture using ACF, CPT, Gutenberg, Elementor, JetEngine, and WooCommerce with custom templates and queries.',
      'Custom functionality, theme and plugin customization, and GSAP-style interactive experiences.',
      'REST API, external data, CRM, analytics, marketing tool, AI feature, and workflow automation integrations.',
      'Core Web Vitals, caching, CDN delivery, technical SEO, indexing, cross-browser consistency, and WordPress security troubleshooting.',
      'Client requirement coordination, revisions, and timelines with designers, developers, and project managers across concurrent projects.',
    ],
  },
  {
    id: 'mit-solutions',
    role: 'Frontend Developer',
    company: 'MIT Solutions Ltd.',
    location: 'Bangladesh',
    period: 'Oct 2023 – Jul 2024',
    summary:
      'Focused on responsive frontend engineering, layout accuracy, UI bug resolution, and timely team delivery.',
    responsibilities: [
      'Built responsive user interfaces using HTML, CSS, JavaScript, and Bootstrap.',
      'Converted design layouts into accurate, maintainable, cross-browser web pages.',
      'Diagnosed and resolved UI issues while collaborating with teammates on delivery deadlines.',
    ],
  },
  {
    id: 'freelance',
    role: 'Independent Web Developer & Automation Specialist',
    company: 'Freelance Development',
    location: 'Remote — International Clients',
    period: 'Ongoing (Dates editable)',
    periodEditable: true,
    summary:
      'Partnering directly with founders, agencies, and growing businesses on tailored WordPress builds, eCommerce platforms, and workflow automations.',
    responsibilities: [
      'End-to-end WordPress, WooCommerce, and Shopify implementation tailored to business objectives.',
      'Dynamic filtering systems, landing pages, CRM hookups, and automated lead/notification pipelines.',
      'Performance audits, technical SEO readiness, migrations, SSL/DNS configuration, and ongoing support.',
    ],
  },
];

// ============================================================
// SECTION 12 — WORK PROCESS
// ============================================================
export const WORK_PROCESS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    description: 'Understand business objectives, audience needs, and technical project requirements.',
  },
  {
    index: '02',
    title: 'Strategize',
    description: 'Plan website architecture, dynamic data models, integrations, and user experience.',
  },
  {
    index: '03',
    title: 'Design & Develop',
    description: 'Build responsive, maintainable, and scalable digital solutions with clean code.',
  },
  {
    index: '04',
    title: 'Integrate & Optimize',
    description: 'Implement APIs, workflow automation, security hardening, and performance tuning.',
  },
  {
    index: '05',
    title: 'Deliver & Improve',
    description: 'Launch, test across devices, refine Core Web Vitals, and support ongoing growth.',
  },
];

// ============================================================
// SECTION 13 — TESTIMONIALS (Auto-hidden when empty!)
// Only add genuine, owner-approved client statements here.
// ============================================================
export const VERIFIED_TESTIMONIALS: Testimonial[] = [];

// ============================================================
// AEO & SEO — FREQUENTLY ASKED QUESTIONS
// Keep synced with FAQPage JSON-LD in index.html
// ============================================================
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'who',
    question: 'Who is Nihal Thamid?',
    answer:
      'Nihal Thamid (H.M.F Al Nihal Thamid Noshin) is a Full-Stack WordPress Developer, Web Engineer, and AI & Automation enthusiast based in Dhaka, Bangladesh, with 3+ years of agency, corporate, and freelance experience building scalable websites and digital systems.',
  },
  {
    id: 'services',
    question: 'What services does Nihal Thamid specialize in?',
    answer:
      'He specializes in custom WordPress development, dynamic website architecture (ACF, CPT, JetEngine, Crocoblock), WooCommerce and Shopify eCommerce builds, HTML/CSS/JavaScript/PHP engineering, REST API and CRM integrations (HubSpot, GoHighLevel), AI workflow automation (n8n, Make, Zapier, OpenAI API), and performance, security, and technical SEO optimization.',
  },
  {
    id: 'international',
    question: 'Does Nihal Thamid work with international clients and remote teams?',
    answer:
      'Yes. He collaborates remotely with international businesses, digital agencies, and product teams across time zones, communicating in professional working English and native Bangla with structured updates and end-to-end delivery.',
  },
  {
    id: 'stack',
    question: 'Which WordPress builders and eCommerce platforms does he use?',
    answer:
      'He works across custom WordPress themes and plugins as well as Gutenberg, Elementor, Breakdance, Divi, WPBakery, and Avada, paired with ACF, CPT, JetEngine, Crocoblock, and JetSmartFilters for dynamic content. For eCommerce, he builds and customizes WooCommerce and Shopify storefronts.',
  },
  {
    id: 'automation',
    question: 'How does Nihal Thamid implement AI and workflow automation?',
    answer:
      'He connects websites, forms, and eCommerce events with CRMs and third-party tools using REST APIs, webhooks, n8n, Make, Zapier, and the OpenAI API—automating lead routing, notifications, data enrichment, and recurring operational tasks.',
  },
  {
    id: 'hire',
    question: 'How can I hire Nihal Thamid or download his CV?',
    answer:
      'You can submit a project inquiry through the contact section on nihalthamid.com, email hnihalthamid@gmail.com directly, connect via LinkedIn (linkedin.com/in/nihalthamid) or GitHub (github.com/NihalThamid), or download his official CV PDF directly from the website.',
  },
];


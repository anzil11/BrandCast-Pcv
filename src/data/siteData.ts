export const STUDIO_IMAGE_URL = '/assets/aistudio/shared_image_2c6ef360.jfif';

export const CONTENT_IMAGES = {
  introConversation: '/src/assets/images/intro_podcast_studio_session_1798463133069.jpg',
  aboutTeam: '/src/assets/images/about_creative_team_1798462678433.jpg',
  aboutPhilosophy: '/src/assets/images/about_creative_philosophy_1798462681914.jpg',
  studioAudio: '/src/assets/images/studio_audio_microphones_1798462681069.jpg',
  studioLighting: '/src/assets/images/studio_lighting_acoustics_1798462682581.jpg',
  filmSet: '/src/assets/images/portfolio_brand_film_1798462682902.jpg',
  serviceSocial: '/src/assets/images/service_social_media_marketing_1798451719989.jpg',
  serviceAds: '/src/assets/images/service_digital_advertising_1798451719999.jpg',
  serviceBranding: '/src/assets/images/service_branding_graphic_design_1798451718434.jpg',
  serviceVideo: '/src/assets/images/service_video_production_1798451721186.jpg',
  serviceWeb: '/src/assets/images/service_website_development_1798451722925.jpg',
  serviceSeo: '/src/assets/images/service_seo_services_1798451722749.jpg',
} as const;

/**
 * Editable BrandCast by PCV contact & business configuration.
 * Replace placeholder values below with your official studio details.
 */
export const BRAND_CONFIG = {
  brandName: 'BrandCast',
  subBrand: 'by pcv',
  fullName: 'BrandCast by PCV',
  tagline: 'Your Voice. Your Story. Your Brand.',
  email: 'brandcastbypcv@gmail.com', // Editable placeholder
  phones: ['+91 9947314511', '+91 7994569100'],
  whatsappNumber: '919947314511', // Digits only, country code included
  addressLine1: 'BrandCast by PCV Pattambi',
  addressLine2: '', // Editable placeholder
  addressHours: 'Mon – Sat · By Appointment', // Editable placeholder
  mapsSearchQuery: 'BrandCast by PCV Studio', // Editable placeholder for external map link
  social: {
    instagram: 'https://www.instagram.com/brandcast.pcv/',
    facebook: 'https://www.facebook.com/profile.php?id=61598183462078',
    linkedin: 'https://www.linkedin.com/in/brandcast/',
    youtube: 'https://www.youtube.com/@Brandcastbypcv',
    spotify: 'https://open.spotify.com/', // Editable placeholder
  },
};

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
}

export type VisualVariant =
  | 'hero-full'
  | 'crop-mic-left'
  | 'crop-mic-right'
  | 'crop-camera-center'
  | 'crop-signage'
  | 'crop-lighting'
  | 'crop-seating'
  | 'plate-audio'
  | 'plate-video'
  | 'plate-edit'
  | 'plate-acoustic'
  | 'plate-brand'
  | 'plate-social'
  | 'plate-corporate'
  | 'plate-ads'
  | 'plate-web'
  | 'plate-seo';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  visual: VisualVariant;
  imageSrc?: string;
  features: string[];
  benefits: string[];
  featuredOnHome?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    index: '01',
    title: 'Social Media Marketing',
    shortDescription:
      'Consistent Instagram and Facebook management, targeted campaigns, content planning, and active audience engagement.',
    fullDescription:
      'Build a recognizable, active digital presence across Instagram and Facebook. We plan structured content calendars, design and publish engaging posts, run social campaigns, and nurture meaningful community interaction that keeps your brand top of mind.',
    visual: 'plate-social',
    imageSrc: '/src/assets/images/service_social_media_marketing_1798451719989.jpg',
    features: [
      'Instagram and Facebook management',
      'Social media campaigns',
      'Content planning and posting',
      'Audience engagement',
    ],
    benefits: [
      'Consistent brand voice and visual presence across social feeds',
      'Higher reach, engagement, and steady community growth',
      'Hands-off scheduling and publishing for busy teams',
    ],
    featuredOnHome: true,
  },
  {
    id: 'digital-advertising',
    index: '02',
    title: 'Digital Advertising',
    shortDescription:
      'Targeted Google Ads and Meta Ads built for measurable lead generation and campaign performance analysis.',
    fullDescription:
      'Reach high-intent audiences precisely when they are ready to act. We plan, launch, and continuously optimize paid search and social campaigns backed by transparent reporting and ongoing performance analysis.',
    visual: 'plate-ads',
    imageSrc: '/src/assets/images/service_digital_advertising_1798451719999.jpg',
    features: [
      'Google Ads',
      'Meta Ads',
      'Lead generation campaigns',
      'Campaign performance analysis',
    ],
    benefits: [
      'Qualified enquiries routed directly to your business',
      'Disciplined budget allocation driven by clear campaign data',
      'Continuous refinement to improve return on ad spend',
    ],
    featuredOnHome: true,
  },
  {
    id: 'branding-and-graphic-design',
    index: '03',
    title: 'Branding & Graphic Design',
    shortDescription:
      'Distinctive logo design, complete brand identity systems, posters, brochures, and campaign marketing creatives.',
    fullDescription:
      'Stand out with a cohesive visual identity engineered for clarity and recall. From foundational logos and color systems to polished print posters, brochures, and digital campaign creatives, every asset reinforces your brand positioning.',
    visual: 'plate-brand',
    imageSrc: '/src/assets/images/service_branding_graphic_design_1798451718434.jpg',
    features: [
      'Logo design',
      'Brand identity',
      'Posters and brochures',
      'Marketing creatives',
    ],
    benefits: [
      'Unified visual language across print, web, and social media',
      'Instant credibility that separates your business from competitors',
      'Ready-to-use creative templates and brand guidelines',
    ],
    featuredOnHome: true,
  },
  {
    id: 'video-production',
    index: '04',
    title: 'Video Production',
    shortDescription:
      'Promotional videos, engaging reels and short videos, crisp video editing, and product advertisements.',
    fullDescription:
      'Bring your message to life with high-impact motion content. Combining our studio environment with disciplined post-production, we produce promotional films, vertical reels, product advertisements, and cleanly edited campaign videos built to convert.',
    visual: 'plate-video',
    imageSrc: '/src/assets/images/service_video_production_1798451721186.jpg',
    features: [
      'Promotional videos',
      'Reels and short videos',
      'Video editing',
      'Product advertisements',
    ],
    benefits: [
      'Scroll-stopping visuals tailored for modern mobile and widescreen feeds',
      'Studio-lit polish that elevates product and brand perception',
      'Flexible cutdowns delivered ready for ads, websites, and social channels',
    ],
    featuredOnHome: true,
  },
  {
    id: 'website-development',
    index: '05',
    title: 'Website Development',
    shortDescription:
      'Responsive business websites, high-converting landing pages, e-commerce websites, and ongoing maintenance.',
    fullDescription:
      'Turn digital attention into lasting business growth with fast, modern, mobile-first websites. Whether you need a polished company website, a focused campaign landing page, a scalable e-commerce store, or reliable maintenance, we build for speed and clarity.',
    visual: 'plate-web',
    imageSrc: '/src/assets/images/service_website_development_1798451722925.jpg',
    features: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Website maintenance',
    ],
    benefits: [
      'Clean, responsive user experience across desktop, tablet, and mobile',
      'Clear conversion pathways engineered for enquiries and sales',
      'Ongoing updates and technical care to keep your site dependable',
    ],
    featuredOnHome: true,
  },
  {
    id: 'seo-services',
    index: '06',
    title: 'SEO Services',
    shortDescription:
      'On-page SEO, technical SEO, strategic keyword research, and Google Business Profile optimization.',
    fullDescription:
      'Help customers find your business organically across search engines and local listings. Our structured SEO approach pairs thorough keyword research with clean on-page structure, technical health improvements, and optimized Google Business Profile visibility.',
    visual: 'plate-seo',
    imageSrc: '/src/assets/images/service_seo_services_1798451722749.jpg',
    features: [
      'On-page SEO',
      'Technical SEO',
      'Keyword research',
      'Google Business Profile optimization',
    ],
    benefits: [
      'Stronger organic search rankings for high-intent customer queries',
      'Improved local discovery and trust on Google search and maps',
      'Sustainable traffic growth that compounds beyond paid campaigns',
    ],
    featuredOnHome: true,
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Podcasts'
  | 'Video Production'
  | 'Brand Films'
  | 'Promotional Videos'
  | 'Social Media Content';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Podcasts',
  'Video Production',
  'Brand Films',
  'Promotional Videos',
  'Social Media Content',
];

export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  duration: string;
  summary: string;
  overview: string;
  deliverables: string[];
  visual: VisualVariant;
  imageSrc?: string;
  aspect: 'tall' | 'wide' | 'square';
  /** Optional YouTube video ID (e.g. "dQw4w9WgXcQ"). Leave empty until real BrandCast videos are added. */
  youtubeId?: string;
  isSamplePlaceholder: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'executive-dialogue-series',
    title: 'Executive Dialogue Series',
    client: 'Sample Showcase · BrandCast Studio',
    category: 'Podcasts',
    year: '2026',
    duration: '42 min format',
    summary: 'Two-chair multi-camera founder interview series filmed under warm acoustic drapery.',
    overview:
      'A showcase concept demonstrating how BrandCast by PCV frames intimate two-person leadership conversations with symmetrical boom-arm placement, softbox key lighting, and clean wide-to-tight camera cuts.',
    deliverables: [
      'Full multi-camera video episode',
      'Mastered audio podcast edition',
      'Highlight reel for social channels',
      'Branded episode title sequence',
    ],
    visual: 'plate-corporate',
    imageSrc: CONTENT_IMAGES.introConversation,
    aspect: 'wide',
    isSamplePlaceholder: true,
  },
  {
    slug: 'behind-the-microphone-sessions',
    title: 'Acoustic Voice & Mic Study',
    client: 'Sample Showcase · Studio Set',
    category: 'Video Production',
    year: '2026',
    duration: '28 min format',
    summary: 'Intimate vocal framing designed for deep storytelling and creator commentary.',
    overview:
      'Focused on closeness and tonal clarity, this production layout pairs close-up camera framing with carefully positioned broadcast microphones to keep the viewer connected to every inflection.',
    deliverables: [
      'Single and dual-angle video edit',
      'Cleaned and leveled master audio',
      'Thumbnail framing selects',
    ],
    visual: 'plate-audio',
    imageSrc: CONTENT_IMAGES.studioAudio,
    aspect: 'tall',
    isSamplePlaceholder: true,
  },
  {
    slug: 'signature-studio-brand-film',
    title: 'Signature Studio Identity Reel',
    client: 'Sample Showcase · BrandCast by PCV',
    category: 'Brand Films',
    year: '2026',
    duration: '01:45 trailer',
    summary: 'Atmospheric brand reveal showcasing set architecture, lighting balance, and signage.',
    overview:
      'Built as a blueprint for brand launch films recorded inside our studio. Combines slow, deliberate camera framing, warm-contrast lighting transitions, and minimalist brand messaging.',
    deliverables: [
      'Widescreen brand film master',
      'Social teaser cutdowns',
      'Audio logo mix and voiceover track',
    ],
    visual: 'plate-video',
    imageSrc: CONTENT_IMAGES.filmSet,
    aspect: 'wide',
    isSamplePlaceholder: true,
  },
  {
    slug: 'season-launch-promo-cut',
    title: 'Season Launch Promo Cut',
    client: 'Sample Showcase · Creator Launch',
    category: 'Promotional Videos',
    year: '2026',
    duration: '00:60 teaser',
    summary: 'High-impact announcement edit designed to build momentum ahead of episode one.',
    overview:
      'Showcases how pre-season trailers combine atmospheric b-roll, crisp host introductions, and structured sound cues into a concise promotional asset for websites and paid campaigns.',
    deliverables: [
      '60-second launch trailer',
      '30-second campaign cutdown',
      'Captioned vertical promo edition',
    ],
    visual: 'plate-acoustic',
    imageSrc: CONTENT_IMAGES.studioLighting,
    aspect: 'square',
    isSamplePlaceholder: true,
  },
  {
    slug: 'short-form-highlight-pack',
    title: 'Vertical Highlight Series',
    client: 'Sample Showcase · Social Engine',
    category: 'Social Media Content',
    year: '2026',
    duration: '00:45 clips',
    summary: 'Vertical captioned clip package repurposed from a single studio recording block.',
    overview:
      'Demonstrates the multi-channel leverage of recording at BrandCast by PCV: one studio session fuels weeks of consistent Reels, Shorts, and LinkedIn video commentary.',
    deliverables: [
      'Vertical 9:16 social edits',
      'Custom typography caption templates',
      'Hook-first opening pacing',
    ],
    visual: 'plate-social',
    imageSrc: CONTENT_IMAGES.serviceSocial,
    aspect: 'tall',
    isSamplePlaceholder: true,
  },
  {
    slug: 'multi-angle-roundtable-format',
    title: 'Multi-Angle Roundtable Production',
    client: 'Sample Showcase · Corporate Media',
    category: 'Video Production',
    year: '2026',
    duration: '35 min format',
    summary: 'Three-camera coverage engineered for natural conversation switching and panel flow.',
    overview:
      'Captures every reaction and handoff across hosts and guests with a dedicated center wide lens paired with angled close-up cameras positioned cleanly out of sightlines.',
    deliverables: [
      'Synchronized 3-camera timeline edit',
      'Balanced panel audio mix',
      'Executive summary clip pack',
    ],
    visual: 'plate-video',
    imageSrc: CONTENT_IMAGES.serviceVideo,
    aspect: 'wide',
    isSamplePlaceholder: true,
  },
  {
    slug: 'audio-first-founder-journal',
    title: 'Audio-First Brand Podcast',
    client: 'Sample Showcase · Audio Series',
    category: 'Podcasts',
    year: '2026',
    duration: '22 min format',
    summary: 'Clean, focused solo and guest audio series mastered for everyday listening.',
    overview:
      'An editorial format centered purely on voice, pacing, and narrative structure—showing how refined acoustic treatment and balanced post-production create effortless audio intimacy.',
    deliverables: [
      'Mastered stereo audio episode',
      'Intro and outro music assembly',
      'Show-notes timestamp markers',
    ],
    visual: 'plate-audio',
    imageSrc: CONTENT_IMAGES.aboutPhilosophy,
    aspect: 'square',
    isSamplePlaceholder: true,
  },
  {
    slug: 'corporate-story-blueprint',
    title: 'Corporate Leadership Story',
    client: 'Sample Showcase · BrandCast Studio',
    category: 'Brand Films',
    year: '2026',
    duration: '03:15 feature',
    summary: 'Refined brand storytelling connecting company vision with authentic human voice.',
    overview:
      'Designed for organizations wanting to step away from stiff corporate scripts toward honest, poised conversations recorded in an elevated studio environment.',
    deliverables: [
      'Hero website brand story video',
      'Press and investor presentation cut',
      'Audio-only briefing version',
    ],
    visual: 'plate-corporate',
    imageSrc: CONTENT_IMAGES.aboutTeam,
    aspect: 'square',
    isSamplePlaceholder: true,
  },
];

export type GalleryCategory =
  | 'All'
  | 'Studio'
  | 'Equipment'
  | 'Lighting'
  | 'Production'
  | 'Creative';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  visual: VisualVariant;
  imageSrc?: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-main-set',
    title: 'Main Podcast Recording Set',
    caption: 'Symmetrical two-seat studio framing with triple camera coverage and pleated acoustic drapery.',
    category: 'Studio',
    visual: 'hero-full',
    aspect: 'landscape',
  },
  {
    id: 'g-video-shoot',
    title: 'Commercial Video Production Set',
    caption: 'Cinema camera rig and overhead softbox lighting capturing tabletop product advertisements.',
    category: 'Production',
    visual: 'plate-video',
    imageSrc: CONTENT_IMAGES.serviceVideo,
    aspect: 'landscape',
  },
  {
    id: 'g-film-crew',
    title: 'Multi-Camera Interview Production',
    caption: 'On-set camera operator framing a two-person interview beneath overhead diffused lighting.',
    category: 'Production',
    visual: 'plate-video',
    imageSrc: CONTENT_IMAGES.filmSet,
    aspect: 'landscape',
  },
  {
    id: 'g-mic-host',
    title: 'Broadcast Microphone & Audio Station',
    caption: 'Articulated boom positioning paired with studio headphones and a minimal dark audio interface.',
    category: 'Equipment',
    visual: 'plate-audio',
    imageSrc: CONTENT_IMAGES.studioAudio,
    aspect: 'landscape',
  },
  {
    id: 'g-brand-identity',
    title: 'Brand Identity & Print Direction',
    caption: 'Cohesive navy and white stationery, brochures, posters, and logo grid presentations.',
    category: 'Creative',
    visual: 'plate-brand',
    imageSrc: CONTENT_IMAGES.serviceBranding,
    aspect: 'landscape',
  },
  {
    id: 'g-softbox-key',
    title: 'Softbox Key Lighting & Acoustics',
    caption: 'Warm diffused softbox light paired with pleated acoustic drapery and walnut wall slats.',
    category: 'Lighting',
    visual: 'plate-acoustic',
    imageSrc: CONTENT_IMAGES.studioLighting,
    aspect: 'landscape',
  },
  {
    id: 'g-team-collab',
    title: 'Creative Direction & Review Desk',
    caption: 'Production crew reviewing live framing, edit timelines, and camera setup between takes.',
    category: 'Studio',
    visual: 'plate-corporate',
    imageSrc: CONTENT_IMAGES.aboutTeam,
    aspect: 'landscape',
  },
  {
    id: 'g-social-studio',
    title: 'Social Content Planning Desk',
    caption: 'Curated Instagram grid planning and mobile filming setup for consistent digital publishing.',
    category: 'Creative',
    visual: 'plate-social',
    imageSrc: CONTENT_IMAGES.serviceSocial,
    aspect: 'landscape',
  },
  {
    id: 'g-conversation-lounge',
    title: 'Guest Lounge & Conversation Zone',
    caption: 'Comfortable armchairs angled for effortless eye contact before and during recording days.',
    category: 'Studio',
    visual: 'plate-corporate',
    imageSrc: CONTENT_IMAGES.introConversation,
    aspect: 'landscape',
  },
  {
    id: 'g-director-desk',
    title: 'Audio Monitoring & Pre-Production',
    caption: 'Closed-back monitoring headphones, cinema lens optics, and editorial notes prepared per session.',
    category: 'Equipment',
    visual: 'plate-edit',
    imageSrc: CONTENT_IMAGES.aboutPhilosophy,
    aspect: 'landscape',
  },
  {
    id: 'g-web-workspace',
    title: 'Website Design & Development Suite',
    caption: 'Responsive desktop and mobile interface builds tailored for brand clarity and conversion.',
    category: 'Creative',
    visual: 'plate-web',
    imageSrc: CONTENT_IMAGES.serviceWeb,
    aspect: 'landscape',
  },
  {
    id: 'g-campaign-analytics',
    title: 'Digital Campaign & Growth Desk',
    caption: 'Multi-screen performance monitoring supporting Google Ads, Meta Ads, and lead generation.',
    category: 'Production',
    visual: 'plate-ads',
    imageSrc: CONTENT_IMAGES.serviceAds,
    aspect: 'landscape',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Your Session',
    description:
      'Select audio podcast recording, multi-camera video production, brand film, or ongoing creative support tailored to your goals.',
  },
  {
    step: '02',
    title: 'Visit Our Studio',
    description:
      'Arrive to a pre-lit, acoustically prepared set with seating, microphones, and cameras ready so you can settle in effortlessly.',
  },
  {
    step: '03',
    title: 'Record Your Content',
    description:
      'Focus solely on the conversation while our studio environment captures crisp audio and composed multi-angle footage.',
  },
  {
    step: '04',
    title: 'Edit and Produce',
    description:
      'Our post-production workflow refines sound clarity, switches camera angles, balances visuals, and prepares platform-ready formats.',
  },
  {
    step: '05',
    title: 'Publish Your Story',
    description:
      'Launch full episodes, YouTube video shows, brand films, and short-form social clips with consistent studio-grade polish.',
  },
];

export const WHY_CHOOSE_BRANDCAST = [
  {
    index: '01',
    title: 'Professional Studio Environment',
    description:
      'Purpose-designed space with warm acoustic drapery, balanced lighting, and clean visual depth tailored for camera and sound.',
  },
  {
    index: '02',
    title: 'Quality Recording Experience',
    description:
      'Thoughtfully configured seating, boom-mounted microphones, and quiet surroundings keep speakers focused and comfortable.',
  },
  {
    index: '03',
    title: 'Creative Production Support',
    description:
      'Guided session framing, audio checks, and post-production care so creators and businesses can show up and speak with confidence.',
  },
  {
    index: '04',
    title: 'Content-Focused Approach',
    description:
      'Every setup decision serves the story—built to yield flagship episodes alongside repurposed clips and brand media assets.',
  },
  {
    index: '05',
    title: 'Flexible Studio Sessions',
    description:
      'Book individual recording blocks, recurring podcast seasons, or dedicated corporate media shoots aligned with your schedule.',
  },
];

/**
 * Editable Studio Equipment & Technical Specifications.
 * Intentionally avoids inventing specific brands or model numbers.
 * Replace these editable labels with your exact studio gear list whenever ready.
 */
export const STUDIO_SPEC_GROUPS = [
  {
    title: 'Microphone & Audio Setup',
    visual: 'plate-audio' as VisualVariant,
    imageSrc: CONTENT_IMAGES.studioAudio,
    summary: 'Configured for natural vocal clarity and comfortable, fatigue-free conversation across long sessions.',
    specs: [
      { label: 'Microphones', value: 'Dedicated broadcast vocal microphones (editable spec)' },
      { label: 'Mounting', value: 'Articulated studio boom arms for clean desk clearance' },
      { label: 'Monitoring', value: 'Closed-back headphone monitoring setup (editable spec)' },
      { label: 'Capture', value: 'Multi-track audio recording interface (editable spec)' },
    ],
  },
  {
    title: 'Camera & Video Recording Setup',
    visual: 'plate-video' as VisualVariant,
    imageSrc: CONTENT_IMAGES.serviceVideo,
    summary: 'Synchronized multi-angle coverage delivering balanced wide shots and natural speaker close-ups.',
    specs: [
      { label: 'Angle Layout', value: 'Triple-angle camera configuration (wide + dual close-up)' },
      { label: 'Stabilization', value: 'Heavy-duty studio tripods with locked horizon framing' },
      { label: 'Capture Format', value: 'High-definition / 4K-ready recording workflow (editable spec)' },
      { label: 'Set Depth', value: 'Consistent focal framing with backlit BrandCast backdrop' },
    ],
  },
  {
    title: 'Lighting & Acoustic Environment',
    visual: 'plate-acoustic' as VisualVariant,
    imageSrc: CONTENT_IMAGES.studioLighting,
    summary: 'Diffused cinematic lighting paired with soft, full-height pleated drapery for echo-controlled recordings.',
    specs: [
      { label: 'Key Lighting', value: 'Dual diffused softbox studio lights (editable spec)' },
      { label: 'Ambient Fill', value: 'Overhead balanced studio fixtures with gentle background glow' },
      { label: 'Acoustic Control', value: 'Full-perimeter heavy pleated acoustic curtains & floor rug' },
      { label: 'Atmosphere', value: 'Quiet, climate-controlled room built for uninterrupted takes' },
    ],
  },
];

export const STUDIO_FACILITIES = [
  {
    title: 'Ready-to-Roll Set',
    description: 'Pre-positioned microphones, seating, and lighting reduce setup time before every session.',
  },
  {
    title: 'Guest Comfort Lounge',
    description: 'A welcoming atmosphere for visiting executives, founders, and creators before recording begins.',
  },
  {
    title: 'Customizable Visual Mood',
    description: 'Clean neutral seating and lighting balance adapt naturally to corporate, editorial, or creator shows.',
  },
  {
    title: 'Dedicated Production Guidance',
    description: 'On-site session support ensures smooth framing, clear sound monitoring, and confident pacing.',
  },
  {
    title: 'Multi-Format Capture',
    description: 'Simultaneous audio and video workflows designed to feed podcasts, YouTube, and vertical social clips.',
  },
  {
    title: 'Editable Gear Profiles',
    description: 'Space and signal flow ready to accommodate custom props, brand signage, or specialized session briefs.',
  },
];

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_CONFIG, PORTFOLIO_PROJECTS } from '../data/siteData';

interface SeoMeta {
  title: string;
  description: string;
  keywords: string;
}

const DEFAULT_SEO: SeoMeta = {
  title: `${BRAND_CONFIG.fullName} — Podcast Studio & Creative Media`,
  description:
    'Record studio-grade podcasts, video shows, and brand content with BrandCast by PCV. Explore our studio, digital marketing services, and book a session.',
  keywords:
    'BrandCast by PCV, podcast studio, podcast recording studio, video podcast production, creative media production, social media marketing, digital advertising, Google Ads, Meta Ads, branding and graphic design, video production, website development, SEO services',
};

const ROUTE_SEO: Record<string, SeoMeta> = {
  '/': DEFAULT_SEO,
  '/about': {
    title: `About Us — ${BRAND_CONFIG.fullName}`,
    description:
      'Discover the story, creative philosophy, and vision behind BrandCast by PCV, a modern podcast recording studio and creative media production brand.',
    keywords:
      'about BrandCast by PCV, podcast studio story, creative media studio, video production team, brand storytelling studio, audio visual production brand',
  },
  '/studio': {
    title: `Podcast Studio — ${BRAND_CONFIG.fullName}`,
    description:
      'Tour the BrandCast by PCV podcast recording studio featuring triple-camera framing, boom-arm microphones, softbox lighting, and acoustic drapery.',
    keywords:
      'podcast recording studio, multi-camera podcast studio, video podcast studio setup, broadcast microphones, softbox lighting studio, acoustic podcast room, studio booking',
  },
  '/podcast-studio': {
    title: `Podcast Studio — ${BRAND_CONFIG.fullName}`,
    description:
      'Tour the BrandCast by PCV podcast recording studio featuring triple-camera framing, boom-arm microphones, softbox lighting, and acoustic drapery.',
    keywords:
      'podcast recording studio, multi-camera podcast studio, video podcast studio setup, broadcast microphones, softbox lighting studio, acoustic podcast room, studio booking',
  },
  '/services': {
    title: `Services — ${BRAND_CONFIG.fullName}`,
    description:
      'Explore BrandCast by PCV services including Social Media Marketing, Digital Advertising, Branding & Graphic Design, Video Production, Web Development, and SEO.',
    keywords:
      'social media marketing, Instagram and Facebook management, Google Ads, Meta Ads, lead generation campaigns, logo design, brand identity, graphic design, promotional videos, reels editing, product advertisements, business websites, landing pages, e-commerce websites, on-page SEO, technical SEO, Google Business Profile optimization',
  },
  '/portfolio': {
    title: `Portfolio — ${BRAND_CONFIG.fullName}`,
    description:
      'Browse BrandCast by PCV podcast productions, video shoots, brand films, promotional cuts, and social media content formats.',
    keywords:
      'podcast portfolio, video production showcase, brand films, promotional video examples, social media reels portfolio, creative media projects, BrandCast work',
  },
  '/gallery': {
    title: `Studio Gallery — ${BRAND_CONFIG.fullName}`,
    description:
      'View photos from inside BrandCast by PCV including our main podcast set, audio stations, lighting acoustics, creative direction desk, and video shoots.',
    keywords:
      'podcast studio gallery, studio photos, recording room interior, video production set photos, studio lighting setup, microphone station gallery',
  },
  '/book': {
    title: `Book a Studio Session — ${BRAND_CONFIG.fullName}`,
    description:
      'Send a booking enquiry to schedule your next podcast recording, video production, or creative media consultation with BrandCast by PCV.',
    keywords:
      'book podcast studio, podcast studio enquiry, schedule recording session, reserve video podcast room, creative agency consultation, BrandCast booking',
  },
  '/contact': {
    title: `Contact Us — ${BRAND_CONFIG.fullName}`,
    description:
      'Get in touch with BrandCast by PCV for podcast studio bookings, corporate productions, digital marketing services, or private studio visits.',
    keywords:
      'contact BrandCast by PCV, podcast studio contact, creative media enquiry, WhatsApp studio booking, corporate video enquiry, digital marketing contact',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Synchronizes document title, meta description, meta keywords,
 * OpenGraph/Twitter tags, and canonical URL on every route navigation.
 */
export function PageSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    let meta = ROUTE_SEO[pathname];

    if (!meta && pathname.startsWith('/portfolio/')) {
      const slug = pathname.replace('/portfolio/', '');
      const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
      if (project) {
        meta = {
          title: `${project.title} — ${BRAND_CONFIG.fullName}`,
          description: `${project.summary} Explore deliverables and production format details from BrandCast by PCV.`,
          keywords: `${project.title}, ${project.category}, podcast production, video production, BrandCast by PCV portfolio`,
        };
      }
    }

    const active = meta ?? DEFAULT_SEO;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    document.title = active.title;
    upsertMeta('name', 'description', active.description);
    upsertMeta('name', 'keywords', active.keywords);

    upsertMeta('property', 'og:title', active.title);
    upsertMeta('property', 'og:description', active.description);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:title', active.title);
    upsertMeta('name', 'twitter:description', active.description);

    upsertCanonical(canonicalUrl);
  }, [pathname]);

  return null;
}

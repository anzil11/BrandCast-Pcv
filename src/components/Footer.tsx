import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Podcast Studio', to: '/studio' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Book a Session', to: '/book' },
  { label: 'Contact', to: '/contact' },
];

const CORE_SERVICES = [
  { label: 'Social Media Marketing', to: '/services#social-media-marketing' },
  { label: 'Digital Advertising', to: '/services#digital-advertising' },
  { label: 'Branding & Graphic Design', to: '/services#branding-and-graphic-design' },
  { label: 'Video Production', to: '/services#video-production' },
  { label: 'Website Development', to: '/services#website-development' },
  { label: 'SEO Services', to: '/services#seo-services' },
];

export function Footer() {
  return (
    <footer className="bg-[#090B10] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block" aria-label="BrandCast by PCV">
              <img
                src="/assets/brandcast-logo-white.png"
                alt="BrandCast by PCV"
                className="h-8 sm:h-9 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              A dedicated podcast recording studio and creative media production brand built for
              founders, creators, and organizations ready to tell unforgettable stories.
            </p>
            <p className="font-display text-sm font-bold tracking-tight text-white">
              {BRAND_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-[#073B78]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-[#073B78]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-[#073B78]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-[#073B78]"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 sm:col-span-1 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Services</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {CORE_SERVICES.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="transition-colors hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">Studio Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="hover:text-white break-all"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <div className="flex flex-col">
                  {BRAND_CONFIG.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <span>
                  {BRAND_CONFIG.addressLine1}
                  <br />
                  {BRAND_CONFIG.addressLine2}
                  <br />
                  <span className="text-xs text-white/50">{BRAND_CONFIG.addressHours}</span>
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#073B78] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#14569A]"
              >
                Book a Studio Session
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom hairline bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.fullName}. All rights reserved.</p>
          <p>Podcast Studio &amp; Creative Media Production</p>
        </div>
      </div>
    </footer>
  );
}

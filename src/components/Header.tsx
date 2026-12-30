import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../data/siteData';
import { drawerItemVariants, drawerVariants } from '../animations/motionVariants';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Podcast Studio', to: '/studio', highlight: true },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isDarkHeroRoute = ['/', '/studio', '/podcast-studio', '/about', '/services', '/gallery'].includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useDarkChrome = !scrolled && isDarkHeroRoute;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useDarkChrome
            ? 'bg-gradient-to-b from-[#090B10]/80 via-[#090B10]/35 to-transparent border-b border-white/10'
            : 'bg-white/95 backdrop-blur-md border-b border-[#090B10]/8 shadow-[0_6px_28px_rgba(6,43,85,0.06)]'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Left: BrandCast by PCV Logo */}
          <Link
            to="/"
            className="bc-focus-ring flex items-center whitespace-nowrap shrink-0 rounded-md"
            aria-label="BrandCast by PCV — Home"
          >
            <img
              src={useDarkChrome ? '/assets/brandcast-logo-white.png' : '/assets/brandcast-logo.png'}
              alt="BrandCast by PCV"
              className="h-8 sm:h-9 w-auto"
            />
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const base =
                    'group relative py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 bc-focus-ring rounded-sm';
                  if (item.highlight) {
                    if (useDarkChrome) {
                      return `${base} font-semibold ${
                        isActive ? 'text-white' : 'text-white hover:text-white'
                      }`;
                    }
                    return `${base} font-semibold ${
                      isActive ? 'text-[#073B78]' : 'text-[#073B78] hover:text-[#14569A]'
                    }`;
                  }
                  if (useDarkChrome) {
                    return `${base} ${
                      isActive ? 'text-white font-semibold' : 'text-white/80 hover:text-white'
                    }`;
                  }
                  return `${base} ${
                    isActive ? 'text-[#090B10] font-semibold' : 'text-[#7C8795] hover:text-[#090B10]'
                  }`;
                }}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full transition-transform duration-200 origin-left ${
                        useDarkChrome ? 'bg-white' : 'bg-[#073B78]'
                      } ${
                        isActive || item.highlight
                          ? isActive
                            ? 'scale-x-100'
                            : 'scale-x-100 opacity-35 group-hover:opacity-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Compact Desktop Nav (lg–xl) */}
          <nav
            className="hidden lg:flex xl:hidden items-center gap-4"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    item.highlight
                      ? useDarkChrome
                        ? 'font-semibold text-white underline underline-offset-4 decoration-white/60'
                        : 'font-semibold text-[#073B78] underline underline-offset-4 decoration-[#073B78]/40'
                      : useDarkChrome
                      ? isActive
                        ? 'text-white font-semibold'
                        : 'text-white/80 hover:text-white'
                      : isActive
                      ? 'text-[#090B10] font-semibold'
                      : 'text-[#7C8795] hover:text-[#090B10]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="hidden sm:block">
              <Link
                to="/book"
                className={`bc-focus-ring inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  useDarkChrome
                    ? 'bg-white text-[#073B78] hover:bg-[#F5F7FA]'
                    : 'bg-[#073B78] text-white hover:bg-[#062B55]'
                }`}
              >
                Book a Session
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`bc-focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden ${
                useDarkChrome
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#090B10] hover:bg-[#F5F7FA]'
              }`}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[70] flex flex-col bg-[#090B10] text-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-18 items-center justify-between border-b border-white/10 px-5 sm:px-8">
              <Link to="/" onClick={() => setMobileOpen(false)} aria-label="BrandCast by PCV Home">
                <img
                  src="/assets/brandcast-logo-white.png"
                  alt="BrandCast by PCV"
                  className="h-7 w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6 sm:px-10 py-6">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  custom={idx}
                  variants={drawerItemVariants}
                  initial="closed"
                  animate="open"
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                        isActive || item.highlight
                          ? 'text-white'
                          : 'text-white/70 hover:text-white'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-body text-xs font-medium tabular-nums text-white/40">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </span>
                    {item.highlight && (
                      <span className="font-body text-xs font-medium text-[#7BAFE8]">
                        Featured
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/10 bg-[#062B55]/50 px-6 sm:px-10 py-6 space-y-3">
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-[#073B78] hover:bg-[#F5F7FA]"
              >
                Book a Session
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl('Hello BrandCast by PCV, I would like to enquire about booking a studio session.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <p className="pt-1 text-center text-xs text-white/55">
                {BRAND_CONFIG.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

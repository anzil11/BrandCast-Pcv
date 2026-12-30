import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { STUDIO_IMAGE_URL } from '../data/siteData';
import { SoundWave } from './SoundWave';

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  showLogo?: boolean;
  extraScrim?: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'podcast-studio',
    eyebrow: 'Podcast Studio & Creative Media',
    headline: 'Your Voice.\nYour Story. Your Brand',
    description: 'Where powerful conversations become unforgettable content.',
    imageSrc: STUDIO_IMAGE_URL,
    imageAlt: 'BrandCast by PCV podcast recording studio set',
    objectPosition: '50% 58%',
    primaryLabel: 'Explore Our Studio',
    primaryTo: '/studio',
    secondaryLabel: 'Book a Session',
    secondaryTo: '/book',
    showLogo: true,
  },
  {
    id: 'video-production',
    eyebrow: 'Video Production',
    headline: 'Cinema-Grade Video Production.',
    description:
      'Promotional videos, reels, video editing, and product advertisements crafted under balanced studio lighting.',
    imageSrc: '/src/assets/images/service_video_production_1798451721186.jpg',
    imageAlt: 'Commercial video production camera filming under studio softbox lights',
    objectPosition: '50% 45%',
    primaryLabel: 'Explore Video Services',
    primaryTo: '/services#video-production',
    secondaryLabel: 'Book a Session',
    secondaryTo: '/book?service=Video%20Production',
  },
  {
    id: 'branding-design',
    eyebrow: 'Branding & Graphic Design',
    headline: 'Visual Identity That Stands Out.',
    description:
      'Logo design, brand identity systems, posters, brochures, and campaign creatives built for clarity and recall.',
    imageSrc: '/src/assets/images/service_branding_graphic_design_1798451718434.jpg',
    imageAlt: 'Navy and white brand identity stationery, brochures, and logo grid layout',
    objectPosition: '50% 50%',
    primaryLabel: 'View Branding Services',
    primaryTo: '/services#branding-and-graphic-design',
    secondaryLabel: 'View Our Work',
    secondaryTo: '/portfolio',
    extraScrim: 'bg-[#090B10]/55',
  },
  {
    id: 'digital-growth',
    eyebrow: 'Digital Marketing & Web',
    headline: 'Digital Growth Built to Perform.',
    description:
      'Social media marketing, Google & Meta Ads, modern websites, and SEO working together to grow your brand.',
    imageSrc: '/src/assets/images/service_digital_advertising_1798451719999.jpg',
    imageAlt: 'Digital advertising analytics workspace with upward campaign performance charts',
    objectPosition: '50% 50%',
    primaryLabel: 'Explore All Services',
    primaryTo: '/services',
    secondaryLabel: 'Start a Project',
    secondaryTo: '/book',
  },
];

const AUTOPLAY_MS = 6000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, prefersReduced]);

  const goTo = (index: number) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const current = SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured highlights slider"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goTo(activeIndex + 1);
        if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
      }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#090B10] pt-24 pb-8 text-white focus:outline-none"
    >
      {/* Background Sliding Photography */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 6.2, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <img
              src={current.imageSrc}
              alt={current.imageAlt}
              style={{ objectPosition: current.objectPosition }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
            />
            {current.extraScrim && (
              <div className={`pointer-events-none absolute inset-0 ${current.extraScrim}`} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Measured Contrast Scrim */}
        <div className="bc-hero-scrim pointer-events-none absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090B10] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Left / Right Arrow Controls (Desktop) */}
      <button
        type="button"
        onClick={() => goTo(activeIndex - 1)}
        aria-label="Previous slide"
        className="bc-focus-ring absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#090B10]/40 p-3 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#073B78] lg:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => goTo(activeIndex + 1)}
        aria-label="Next slide"
        className="bc-focus-ring absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#090B10]/40 p-3 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#073B78] lg:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Center Slide Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 sm:px-12 lg:px-20 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-4xl flex-col items-center"
          >
            {current.showLogo ? (
              <div className="mb-6">
                <img
                  src="/assets/brandcast-logo-white.png"
                  alt="BrandCast by PCV"
                  className="h-8 sm:h-9 w-auto opacity-95"
                />
              </div>
            ) : (
              <p className="mb-5 text-sm font-semibold text-[#96C0F0]">
                {current.eyebrow}
              </p>
            )}

            <h1 className="font-display whitespace-pre-line text-[clamp(2.35rem,5.6vw,5.1rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              {current.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-white/85">
              {current.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={current.primaryTo}
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#14569A] whitespace-nowrap"
                >
                  {current.primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={current.secondaryTo}
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#073B78] whitespace-nowrap"
                >
                  {current.secondaryLabel}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls Row: Wave + Slide Progress Indicators + Scroll Cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 sm:px-8 lg:px-12 pt-8 md:flex-row md:items-end md:justify-between">
        {/* Left: Sound wave + current slide label */}
        <div className="hidden md:flex items-center gap-4 text-xs text-white/70 min-w-[260px]">
          <SoundWave bars={12} heightClass="h-6" colorClass="bg-white/70" />
          <span className="truncate">{current.eyebrow}</span>
        </div>

        {/* Center: Progress Indicator Bars + Mobile Arrows */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#090B10]/40 text-white lg:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Select hero slide">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => goTo(idx)}
                  className="group flex flex-col items-start gap-1.5 py-1 bc-focus-ring rounded-sm"
                >
                  <span
                    className={`text-[11px] font-semibold tabular-nums transition-colors ${
                      isActive ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="relative h-[3px] w-10 sm:w-14 overflow-hidden rounded-full bg-white/25">
                    {isActive && (
                      <motion.span
                        key={`${slide.id}-${isPaused ? 'paused' : 'playing'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused || prefersReduced ? 1 : 1 }}
                        transition={
                          isPaused || prefersReduced
                            ? { duration: 0.2 }
                            : { duration: AUTOPLAY_MS / 1000, ease: 'linear' }
                        }
                        className="absolute inset-0 origin-left bg-white"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#090B10]/40 text-white lg:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Scroll Cue */}
        <div className="flex justify-center md:justify-end md:min-w-[260px]">
          <a
            href="#studio-intro"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/75 transition-colors hover:text-white"
            aria-label="Scroll to studio introduction"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

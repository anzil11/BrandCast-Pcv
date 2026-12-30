import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Camera, Expand, Lightbulb, Mic, Volume2 } from 'lucide-react';
import { STUDIO_IMAGE_URL } from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { MotionReveal } from './SectionMotion';
import { SoundWave } from './SoundWave';

interface StudioHighlightItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Camera;
  /** Subtle focus point coordinates on the authentic 4:5 studio photograph */
  focusX: string;
  focusY: string;
}

const HIGHLIGHTS: StudioHighlightItem[] = [
  {
    id: 'cameras',
    index: '01',
    title: 'Triple-Camera Coverage',
    subtitle: 'Wide establishing + dual close-ups',
    description:
      'Three tripod-mounted cameras frame the host, guest, and full symmetrical set simultaneously for smooth, broadcast-ready conversation cuts.',
    icon: Camera,
    focusX: '50%',
    focusY: '71%',
  },
  {
    id: 'microphones',
    index: '02',
    title: 'Dual Boom Vocal Stations',
    subtitle: 'Balanced host & guest capture',
    description:
      'Two articulated boom-arm microphones keep vocal pickup consistent and natural while leaving the conversation table open and uncluttered.',
    icon: Mic,
    focusX: '34%',
    focusY: '60%',
  },
  {
    id: 'lighting',
    index: '03',
    title: 'Diffused Softbox Lighting',
    subtitle: 'Warm key light + overhead fill',
    description:
      'Paired studio softboxes and subtle ceiling fixtures shape soft skin tones and gentle architectural shadows across the pleated backdrop.',
    icon: Lightbulb,
    focusX: '14%',
    focusY: '45%',
  },
  {
    id: 'acoustics',
    index: '04',
    title: 'Acoustic Drapery & Branding',
    subtitle: 'Backlit logo wall & sound control',
    description:
      'Floor-to-ceiling pleated curtains and a grounded rug soften room reflections behind the illuminated BrandCast by PCV centerpiece emblem.',
    icon: Volume2,
    focusX: '50%',
    focusY: '48%',
  },
];

const QUICK_SPECS = [
  { value: '3-Angle', label: 'Camera Framing' },
  { value: '2-Seat', label: 'Guest Layout' },
  { value: 'Diffused', label: 'Softbox Lighting' },
  { value: 'Treated', label: 'Acoustic Drapery' },
];

export function StudioShowcaseHighlight() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isLightboxOpen]);

  const activeItem = HIGHLIGHTS.find((item) => item.id === activeId) ?? null;

  return (
    <section
      id="studio-showcase"
      className="relative overflow-hidden border-y border-white/10 bg-[#090B10] py-20 lg:py-28 text-white"
    >
      {/* Architectural Spotlight Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 28% 48%, rgba(20, 86, 154, 0.28) 0%, rgba(6, 43, 85, 0.16) 36%, rgba(9, 11, 16, 0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#073B78]/20 blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="bc-showcase-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke="#FFFFFF" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bc-showcase-grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Highlight Split: Authentic 4:5 Studio Portrait + Editorial Breakdown */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Pristine 4:5 Podcast Studio Photo Stage */}
          <MotionReveal direction="left" className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              {/* Subtle Ambient Frame Halo */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#14569A]/35 via-[#073B78]/10 to-transparent blur-xl"
                aria-hidden="true"
              />

              <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#090B10] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={STUDIO_IMAGE_URL}
                    alt="BrandCast by PCV flagship podcast recording studio set showing backlit logo wall, dual armchairs, boom microphones, softbox lights, and triple camera rig"
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Optical Spotlight Reticle — appears only while user highlights a feature */}
                  <AnimatePresence>
                    {activeItem && (
                      <motion.div
                        key={activeItem.id}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        style={{ left: activeItem.focusX, top: activeItem.focusY }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <span className="relative flex h-16 w-16 items-center justify-center">
                          <span className="absolute inset-0 rounded-full border border-[#96C0F0]/80 bg-[#073B78]/25 shadow-[0_0_24px_rgba(150,192,240,0.5)] backdrop-blur-[1px]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Subtle Fullscreen View Control */}
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label="Inspect full podcast studio photograph"
                    className="bc-focus-ring absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#090B10]/65 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-[#073B78]"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>

                {/* Clean Footer Bar Below Photo — Never Covers Cameras */}
                <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#06090F]/95 px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white truncate">
                      {activeItem ? activeItem.title : 'Flagship Podcast Recording Suite'}
                    </p>
                    <p className="text-xs text-white/60 truncate">
                      {activeItem
                        ? activeItem.subtitle
                        : 'Select any highlight on the right to inspect the room'}
                    </p>
                  </div>
                  <SoundWave bars={8} heightClass="h-5" colorClass="bg-[#96C0F0]/80" />
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* RIGHT: Flagship Highlight Editorial Copy + Interactive Feature Index */}
          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#96C0F0]">
                <span>Podcast Studio Showcase</span>
                <span className="h-[1px] w-8 bg-[#96C0F0]/45" aria-hidden="true" />
                <span className="text-white/60 font-medium">Featured Set</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-white leading-[1.08]">
                A flagship set crafted for commanding sound and image.
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-white/75">
                Step into our purpose-built recording room—designed from the ground up so founders,
                creators, and leadership teams look poised, sound crystal clear, and publish without
                compromise.
              </p>
            </div>

            {/* Interactive Hairline Studio Feature Selector */}
            <div
              className="divide-y divide-white/10 border-t border-b border-white/10"
              onMouseLeave={() => setActiveId(null)}
            >
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(isActive ? null : item.id)}
                    className={`bc-focus-ring group flex w-full items-start gap-4 px-2 py-4 sm:py-5 text-left transition-colors ${
                      isActive ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-[#96C0F0]/60 bg-[#073B78] text-white'
                          : 'border-white/15 bg-white/[0.04] text-[#96C0F0] group-hover:border-white/30'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-base sm:text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <span className="font-display text-xs font-bold tabular-nums text-[#96C0F0]/80 shrink-0">
                          {item.index}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-white/68">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Dual Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/studio"
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap"
                >
                  Explore the Studio
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/book"
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap"
                >
                  Book a Studio Session
                </Link>
              </motion.div>
            </div>
          </MotionReveal>
        </div>

        {/* Full-Width Studio Highlight Spec Strip */}
        <MotionReveal
          direction="up"
          delay={0.12}
          className="mt-14 lg:mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {QUICK_SPECS.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white tabular-nums">
                {spec.value}
              </p>
              <p className="text-xs sm:text-sm text-white/60">{spec.label}</p>
            </div>
          ))}
        </MotionReveal>
      </div>

      {/* Simple Lightbox for Full Studio Inspection */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Full view of BrandCast by PCV podcast studio"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#090B10]/95 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.img
              src={STUDIO_IMAGE_URL}
              alt="BrandCast by PCV flagship podcast recording studio set"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
              className="max-h-[90vh] max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="bc-focus-ring fixed right-5 top-5 rounded-lg border border-white/25 bg-[#090B10]/80 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#073B78]"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

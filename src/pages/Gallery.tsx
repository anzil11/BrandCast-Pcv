import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import {
  BRAND_CONFIG,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import {
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '../components/SectionMotion';
import { StudioGallery } from '../components/StudioGallery';
import { StudioVisual } from '../components/StudioVisual';
import { LightboxModal } from '../components/LightboxModal';
import { CTA } from '../components/CTA';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Studio',
  'Equipment',
  'Lighting',
  'Production',
  'Creative',
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [spotlightIndex, setSpotlightIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = `Gallery — ${BRAND_CONFIG.fullName}`;
  }, []);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const countFor = (cat: GalleryCategory) =>
    cat === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((i) => i.category === cat).length;

  const spotlightLeft = GALLERY_ITEMS[0];
  const spotlightRight = GALLERY_ITEMS[1];

  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* ─── REFINED DARK HERO ─── */}
      <section className="relative overflow-hidden bg-[#090B10] pt-32 pb-16 lg:pt-40 lg:pb-20 text-white">
        <div
          className="pointer-events-none absolute -right-28 top-0 h-96 w-96 rounded-full bg-[#073B78]/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="lg:col-span-7 space-y-4"
            >
              <p className="text-sm font-semibold text-[#96C0F0]">Studio Gallery</p>
              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-white">
                Inside BrandCast by PCV.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 lg:pb-1"
            >
              <p className="max-w-lg text-base leading-relaxed text-white/75">
                Explore our recording space, lighting setup, microphones, camera angles, and
                creative production studio. Click any photograph to open fullscreen view.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED SPOTLIGHT (WHEN VIEWING ALL) ─── */}
      {activeCategory === 'All' && spotlightLeft && spotlightRight && (
        <section className="bg-[#F5F7FA] border-b border-[#090B10]/8 py-12 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <MotionReveal direction="up" className="mb-6 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#073B78]">Featured Frames</p>
              <p className="text-xs text-[#7C8795] tabular-nums">
                {GALLERY_ITEMS.length} photographs
              </p>
            </MotionReveal>

            <MotionStaggerGroup className="grid gap-6 lg:grid-cols-12">
              {/* Wide Lead Frame */}
              <MotionStaggerItem className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setSpotlightIndex(0)}
                  className="group bc-focus-ring relative h-full w-full overflow-hidden rounded-2xl border border-[#090B10]/10 bg-[#090B10] aspect-[16/10] text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(6,43,85,0.14)]"
                >
                  <StudioVisual
                    variant={spotlightLeft.visual}
                    imageSrc={spotlightLeft.imageSrc}
                    alt={spotlightLeft.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                    priority
                  />
                  <div className="bc-card-scrim pointer-events-none absolute inset-0" />
                  <div className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#090B10]/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                    <p className="text-xs text-white/75">{spotlightLeft.category}</p>
                    <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                      {spotlightLeft.title}
                    </h2>
                  </div>
                </button>
              </MotionStaggerItem>

              {/* Secondary Highlight Frame */}
              <MotionStaggerItem className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setSpotlightIndex(1)}
                  className="group bc-focus-ring relative w-full overflow-hidden rounded-2xl border border-[#090B10]/10 bg-[#090B10] aspect-[16/10] lg:aspect-auto lg:h-full text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(6,43,85,0.14)]"
                >
                  <StudioVisual
                    variant={spotlightRight.visual}
                    imageSrc={spotlightRight.imageSrc}
                    alt={spotlightRight.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <div className="bc-card-scrim pointer-events-none absolute inset-0" />
                  <div className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#090B10]/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs text-white/75">{spotlightRight.category}</p>
                    <h2 className="mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tight">
                      {spotlightRight.title}
                    </h2>
                  </div>
                </button>
              </MotionStaggerItem>
            </MotionStaggerGroup>
          </div>
        </section>
      )}

      {/* ─── FILTERABLE GALLERY GRID ─── */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal direction="up" className="mb-10 flex flex-col gap-4 border-b border-[#090B10]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter gallery by category"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 bc-focus-ring ${
                      isActive
                        ? 'text-white'
                        : 'text-[#090B10] hover:bg-[#F5F7FA] hover:text-[#073B78]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryFilterBg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#073B78]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{category}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          isActive ? 'text-white/75' : 'text-[#7C8795]'
                        }`}
                      >
                        {countFor(category)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#7C8795] tabular-nums shrink-0">
              Showing {filtered.length} {filtered.length === 1 ? 'photo' : 'photos'}
            </p>
          </MotionReveal>

          <MotionReveal direction="up" delay={0.08}>
            <StudioGallery
              items={filtered}
              columnsClass="sm:grid-cols-2 lg:grid-cols-3"
              showCaptions
            />
          </MotionReveal>
        </div>
      </section>

      <CTA
        title="Experience the Space in Person"
        description="Enquire about studio availability to tour the set or book your next recording session."
        primaryLabel="Book a Session"
        primaryTo="/book"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={spotlightIndex}
        onClose={() => setSpotlightIndex(null)}
        onChangeIndex={(next) => setSpotlightIndex(next)}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BRAND_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { MotionReveal } from '../components/SectionMotion';
import { PortfolioCard } from '../components/PortfolioCard';
import { VideoPreviewModal } from '../components/VideoPreviewModal';
import { CTA } from '../components/CTA';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    document.title = `Portfolio — ${BRAND_CONFIG.fullName}`;
  }, []);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full overflow-x-clip">
      {/* Header */}
      <section className="bg-[#090B10] pt-32 pb-16 lg:pt-38 lg:pb-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-sm font-semibold text-[#96C0F0]">Portfolio &amp; Our Work</p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              Stories, shows, and visual productions.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
              Explore sample production formats showcasing our multi-camera studio aesthetic,
              podcast direction, and branded media craft. Replace sample entries with real
              BrandCast by PCV YouTube episodes and films as they publish.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar + Masonry Grid */}
      <section className="bg-[#F5F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Interactive Category Filter Buttons */}
          <MotionReveal direction="up">
            <div
              className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#090B10]/10 pb-6"
              role="tablist"
              aria-label="Filter portfolio by category"
            >
            {PORTFOLIO_CATEGORIES.map((category) => {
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
                      : 'text-[#090B10] hover:bg-white hover:text-[#073B78]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioFilterBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#073B78]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
            </div>
          </MotionReveal>

          {/* Responsive Masonry Columns */}
          <MotionReveal direction="up" delay={0.08}>
            <div className="columns-1 gap-6 md:columns-2 lg:columns-3 space-y-6">
              {filtered.map((project) => (
                <div key={project.slug} className="break-inside-avoid">
                  <PortfolioCard
                    project={project}
                    onPreview={setPreviewProject}
                    aspectClass={
                      project.aspect === 'tall'
                        ? 'aspect-[4/5]'
                        : project.aspect === 'square'
                        ? 'aspect-square'
                        : 'aspect-[16/10]'
                    }
                  />
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTA
        title="Ready to Produce Your Next Featured Project?"
        description="Step into BrandCast by PCV to film your flagship podcast episode, brand film, or campaign reel."
        primaryLabel="Book a Session"
        primaryTo="/book"
        secondaryLabel="Tour the Studio"
        secondaryTo="/studio"
      />

      <VideoPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}

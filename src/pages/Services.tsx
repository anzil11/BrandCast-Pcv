import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND_CONFIG, SERVICES } from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { MotionReveal } from '../components/SectionMotion';
import { StudioVisual } from '../components/StudioVisual';
import { CTA } from '../components/CTA';

export function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  useEffect(() => {
    document.title = `Services — ${BRAND_CONFIG.fullName}`;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.15, 0.4, 0.65] }
    );

    SERVICES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* ─── REFINED PAGE HERO ─── */}
      <section className="relative overflow-hidden bg-[#090B10] pt-32 pb-16 lg:pt-40 lg:pb-20 text-white">
        <div
          className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#073B78]/30 blur-3xl"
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
              <p className="text-sm font-semibold text-[#96C0F0]">Our Services</p>
              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-white">
                Creative media, branding, and digital growth under one roof.
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 lg:pb-1"
            >
              <p className="max-w-lg text-base leading-relaxed text-white/75">
                Six focused disciplines built to strengthen your brand identity, produce standout
                visuals, and drive measurable online visibility across every digital channel.
              </p>
            </motion.div>
          </div>

          {/* Neat Numbered Quick-Jump Directory */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EASE_EDITORIAL }}
            className="mt-12 grid gap-x-6 gap-y-2 border-t border-white/15 pt-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={() => setActiveId(service.id)}
                className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="font-display text-xs font-bold tabular-nums text-[#96C0F0]">
                    {service.index}
                  </span>
                  <span className="truncate font-medium">{service.title}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── STICKY IN-PAGE SECTION NAV (DESKTOP) ─── */}
      <nav
        aria-label="Service sections"
        className="sticky top-18 z-30 hidden border-b border-[#090B10]/10 bg-white/95 backdrop-blur-md lg:block"
      >
        <div className="mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-5 sm:px-8 lg:px-12 py-3">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={() => setActiveId(service.id)}
                className={`relative rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#073B78] text-white'
                    : 'text-[#7C8795] hover:bg-[#F5F7FA] hover:text-[#090B10]'
                }`}
              >
                <span className="mr-1.5 tabular-nums opacity-75">{service.index}</span>
                {service.title}
              </a>
            );
          })}
        </div>
      </nav>

      {/* ─── ALTERNATING CLEAN EDITORIAL SERVICE CHAPTERS ─── */}
      <div>
        {SERVICES.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const isTinted = idx % 2 === 1;

          return (
            <section
              id={service.id}
              key={service.id}
              className={`scroll-mt-32 border-b border-[#090B10]/8 last:border-b-0 ${
                isTinted ? 'bg-[#F5F7FA]' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Visual Column — Exact 4:3 framing, never distorted */}
                  <MotionReveal
                    direction={isReversed ? 'right' : 'left'}
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl border border-[#090B10]/10 bg-[#090B10] shadow-[0_14px_40px_rgba(6,43,85,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(6,43,85,0.14)]">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <StudioVisual
                          variant={service.visual}
                          imageSrc={service.imageSrc}
                          alt={service.title}
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </MotionReveal>

                  {/* Content Column — Clean, structured hierarchy without nested boxes */}
                  <MotionReveal
                    direction={isReversed ? 'left' : 'right'}
                    delay={0.08}
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs font-semibold text-[#073B78]">
                        <span className="tabular-nums">Service {service.index}</span>
                        <span className="h-[1px] w-6 bg-[#073B78]/35" aria-hidden="true" />
                        <span className="text-[#7C8795] font-medium tabular-nums">
                          {service.index} / 0{SERVICES.length}
                        </span>
                      </div>

                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10] leading-[1.12]">
                        {service.title}
                      </h2>

                      <p className="max-w-xl text-[15px] sm:text-base leading-relaxed text-[#7C8795]">
                        {service.fullDescription}
                      </p>
                    </div>

                    {/* Clean Hairline Split: What's Included & Key Outcomes */}
                    <div className="grid gap-8 border-t border-[#090B10]/10 pt-6 sm:grid-cols-2">
                      <div className="space-y-3">
                        <h3 className="font-display text-sm font-bold text-[#090B10]">
                          What&apos;s Included
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#090B10]/80">
                          {service.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5 leading-snug">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#073B78]" strokeWidth={2.25} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-display text-sm font-bold text-[#090B10]">
                          Key Benefits
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#7C8795]">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5 leading-snug">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14569A]"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Clean Single Primary Action */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                        <Link
                          to={`/book?service=${encodeURIComponent(service.title)}`}
                          className="bc-focus-ring inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#062B55] whitespace-nowrap"
                        >
                          Enquire About Service
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </motion.div>
                    </div>
                  </MotionReveal>
                </article>
              </div>
            </section>
          );
        })}
      </div>

      {/* ─── FINAL CTA ─── */}
      <CTA
        title="Need a Tailored Marketing & Production Plan?"
        description="Combine social media, paid advertising, branding, video production, web development, and SEO into one coordinated strategy."
        primaryLabel="Book a Consultation Enquiry"
        primaryTo="/book"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact"
      />
    </div>
  );
}

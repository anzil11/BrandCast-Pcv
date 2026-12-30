import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Check, Headphones, Lightbulb, Mic } from 'lucide-react';
import {
  BRAND_CONFIG,
  CONTENT_IMAGES,
  GALLERY_ITEMS,
  STUDIO_FACILITIES,
  STUDIO_IMAGE_URL,
  STUDIO_SPEC_GROUPS,
} from '../data/siteData';
import { initPageScrollAnimations } from '../animations/gsapAnimations';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { StudioVisual } from '../components/StudioVisual';
import { StudioGallery } from '../components/StudioGallery';
import { SoundWave } from '../components/SoundWave';
import { MotionReveal, MotionStaggerGroup, MotionStaggerItem } from '../components/SectionMotion';
import { CTA } from '../components/CTA';

const FILMSTRIP_ITEMS = [
  { label: 'Main Podcast Studio Set', variant: 'hero-full' as const, imageSrc: undefined },
  { label: 'Broadcast Audio Station', variant: 'plate-audio' as const, imageSrc: CONTENT_IMAGES.studioAudio },
  { label: 'Multi-Camera Film Rig', variant: 'plate-video' as const, imageSrc: CONTENT_IMAGES.filmSet },
  { label: 'Softbox Lighting & Acoustics', variant: 'plate-acoustic' as const, imageSrc: CONTENT_IMAGES.studioLighting },
  { label: 'Pre-Production Preparation', variant: 'plate-edit' as const, imageSrc: CONTENT_IMAGES.aboutPhilosophy },
  { label: 'Guest Conversation Lounge', variant: 'plate-corporate' as const, imageSrc: CONTENT_IMAGES.introConversation },
];

export function PodcastStudio() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = `Podcast Studio — ${BRAND_CONFIG.fullName}`;
    return initPageScrollAnimations(containerRef.current);
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {/* ─── FLAGSHIP STUDIO HERO ─── */}
      <section className="relative flex min-h-[88vh] w-full flex-col justify-end overflow-hidden bg-[#090B10] pt-28 pb-16 sm:pb-20 text-white">
        <img
          src={STUDIO_IMAGE_URL}
          alt="BrandCast by PCV main podcast recording room"
          className="absolute inset-0 h-full w-full object-cover object-[50%_58%] transition-transform duration-700 ease-out hover:scale-[1.03]"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
        />
        <div className="bc-hero-scrim absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              className="lg:col-span-8 space-y-5"
            >
              <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#96C0F0]">
                <SoundWave bars={8} heightClass="h-5" colorClass="bg-[#96C0F0]" />
                <span>BrandCast by PCV · Flagship Studio</span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.03] tracking-tight text-white">
                Your Podcast Starts Here.
              </h1>
              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-white/82">
                A professional space to record conversations, create meaningful content and bring
                your ideas to life.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
              className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap"
                >
                  Book a Session
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <a
                href="#studio-gallery"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                View Gallery
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Studio Highlights Strip (full-width row below hero) */}
      <section className="border-b border-white/10 bg-[#062B55] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-7">
          <MotionStaggerGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <MotionStaggerItem className="flex items-start gap-3">
              <Mic className="mt-0.5 h-5 w-5 shrink-0 text-[#96C0F0]" />
              <div>
                <p className="font-display text-sm font-bold text-white">Dual Vocal Stations</p>
                <p className="text-xs text-white/70">Articulated boom-arm mics</p>
              </div>
            </MotionStaggerItem>
            <MotionStaggerItem className="flex items-start gap-3">
              <Camera className="mt-0.5 h-5 w-5 shrink-0 text-[#96C0F0]" />
              <div>
                <p className="font-display text-sm font-bold text-white">Multi-Angle Framing</p>
                <p className="text-xs text-white/70">Wide + speaker close-up rig</p>
              </div>
            </MotionStaggerItem>
            <MotionStaggerItem className="flex items-start gap-3">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#96C0F0]" />
              <div>
                <p className="font-display text-sm font-bold text-white">Diffused Softbox Rig</p>
                <p className="text-xs text-white/70">Balanced warm key lighting</p>
              </div>
            </MotionStaggerItem>
            <MotionStaggerItem className="flex items-start gap-3">
              <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-[#96C0F0]" />
              <div>
                <p className="font-display text-sm font-bold text-white">Acoustic Drapery</p>
                <p className="text-xs text-white/70">Quiet, echo-softened room</p>
              </div>
            </MotionStaggerItem>
          </MotionStaggerGroup>
        </div>
      </section>

      {/* ─── STUDIO OVERVIEW ─── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <MotionReveal direction="left" className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-[#073B78]">Studio Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10]">
                Designed to frame authority and ease every conversation.
              </h2>
              <p className="text-base leading-relaxed text-[#7C8795]">
                Every detail inside BrandCast by PCV works quietly in harmony. Full-height pleated
                acoustic curtains soften unwanted reflections while creating natural vertical depth
                on camera. Two sculpted armchairs face inward across a low table, encouraging open
                eye contact and natural pacing throughout long-form episodes.
              </p>
              <p className="text-sm text-[#7C8795]">
                Note: Technical equipment specifications below are intentionally structured as
                editable studio profile slots—replace them with your exact gear inventory anytime.
              </p>
            </MotionReveal>
            <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#090B10]/10 aspect-[4/3]">
                <StudioVisual
                  variant="plate-corporate"
                  imageSrc={CONTENT_IMAGES.introConversation}
                  alt="Hosts seated in conversation inside comfortable studio lounge seating"
                  className="h-full w-full"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ─── FULL-WIDTH CINEMATIC PHOTOGRAPH ─── */}
      <section className="relative bg-[#090B10] py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal
            direction="zoom"
            className="overflow-hidden rounded-2xl border border-white/10 aspect-[16/9] relative"
          >
            <StudioVisual
              variant="plate-video"
              imageSrc={CONTENT_IMAGES.filmSet}
              alt="Multi-camera commercial interview shoot inside a studio production room"
              className="h-full w-full"
            />
            <div className="bc-card-scrim pointer-events-none absolute inset-0 opacity-65" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-white">
              <p className="text-xs sm:text-sm text-white/75">Recording Environment</p>
              <p className="mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight">
                Balanced lighting, crisp sightlines, and distraction-free acoustics.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ─── EQUIPMENT & TECHNICAL SETUP (3 DETAILED CHAPTERS) ─── */}
      <section className="bg-[#F5F7FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal direction="up" className="max-w-2xl space-y-3 mb-16">
            <p className="text-sm font-semibold text-[#073B78]">Podcast Equipment Showcase</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10]">
              Precision signal flow, camera framing, and room acoustics.
            </h2>
            <p className="text-sm sm:text-base text-[#7C8795]">
              Specific hardware brands and technical parameters remain editable inside studio settings so every published spec matches your active gear kit.
            </p>
          </MotionReveal>

          <div className="space-y-16 lg:space-y-24">
            {STUDIO_SPEC_GROUPS.map((group, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={group.title}
                  className="grid items-stretch gap-10 lg:grid-cols-12"
                >
                  <MotionReveal
                    direction={reversed ? 'right' : 'left'}
                    className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#090B10]/10 aspect-[4/3] lg:h-full">
                      <StudioVisual
                        variant={group.visual}
                        imageSrc={group.imageSrc}
                        alt={group.title}
                        className="h-full w-full"
                      />
                    </div>
                  </MotionReveal>

                  <MotionReveal
                    direction={reversed ? 'left' : 'right'}
                    delay={0.08}
                    className={`flex flex-col justify-center lg:col-span-6 space-y-6 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="font-display text-sm font-bold tabular-nums text-[#073B78]">
                      0{idx + 1} · Studio Specification
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#090B10]">
                      {group.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#7C8795]">
                      {group.summary}
                    </p>

                    <dl className="divide-y divide-[#090B10]/10 border-t border-b border-[#090B10]/10">
                      {group.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-4 text-sm"
                        >
                          <dt className="font-semibold text-[#090B10]">{spec.label}</dt>
                          <dd className="text-[#7C8795] sm:col-span-2">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </MotionReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── GSAP HORIZONTAL FILMSTRIP (DESKTOP — strictly GSAP, zero Framer overlap) ─── */}
      <section className="gsap-horizontal-section overflow-hidden bg-[#090B10] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-10">
          <p className="text-sm font-semibold text-[#96C0F0]">Every Angle Covered</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Explore the recording environment frame by frame.
          </h2>
        </div>

        <div className="gsap-horizontal-track flex gap-6 px-5 sm:px-8 lg:px-12 pb-4 overflow-x-auto lg:overflow-visible">
          {FILMSTRIP_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className="w-[82vw] sm:w-[46vw] lg:w-[420px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#090B10]"
            >
              <div className="aspect-[16/10] w-full">
                <StudioVisual
                  variant={item.variant}
                  imageSrc={item.imageSrc}
                  alt={item.label}
                  className="h-full w-full"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-display text-sm font-bold text-white">{item.label}</span>
                <span className="text-xs tabular-nums text-white/50">0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STUDIO FACILITIES ─── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal direction="up" className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#073B78]">Studio Facilities</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10]">
              Thoughtful details supporting every recording day.
            </h2>
          </MotionReveal>

          <MotionStaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STUDIO_FACILITIES.map((facility) => (
              <MotionStaggerItem
                key={facility.title}
                className="rounded-xl border border-[#090B10]/10 bg-[#F5F7FA] p-6 space-y-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#073B78] text-white">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#090B10]">
                  {facility.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#7C8795]">
                  {facility.description}
                </p>
              </MotionStaggerItem>
            ))}
          </MotionStaggerGroup>
        </div>
      </section>

      {/* ─── INTERACTIVE STUDIO GALLERY ─── */}
      <section id="studio-gallery" className="bg-[#F5F7FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal
            direction="up"
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12"
          >
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#073B78]">Studio Gallery</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10]">
                Click any frame for full-screen viewing.
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#073B78] hover:text-[#14569A] whitespace-nowrap"
            >
              Open Full Gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <StudioGallery items={GALLERY_ITEMS.slice(0, 6)} />
        </div>
      </section>

      <CTA
        title="Ready to Step Inside the Studio?"
        description="Send a booking enquiry for your preferred date and our production team will follow up to confirm studio availability."
        primaryLabel="Book a Studio Session"
        primaryTo="/book"
        secondaryLabel="Explore All Services"
        secondaryTo="/services"
      />
    </div>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG, CONTENT_IMAGES } from '../data/siteData';
import { StudioVisual } from '../components/StudioVisual';
import { SoundWave } from '../components/SoundWave';
import { MotionReveal, MotionStaggerGroup, MotionStaggerItem } from '../components/SectionMotion';
import { CTA } from '../components/CTA';
import { EASE_EDITORIAL } from '../animations/motionVariants';

const DIFFERENCES = [
  {
    index: '01',
    title: 'Design-Led Studio Atmosphere',
    description:
      'Every texture, light angle, and seating proportion is intentionally balanced so your finished video feels composed, warm, and unmistakably premium.',
  },
  {
    index: '02',
    title: 'Conversation-First Setup',
    description:
      'Technology should never interrupt a great idea. Cameras sit unobtrusively outside eye-lines while microphones support relaxed posture.',
  },
  {
    index: '03',
    title: 'One Session, Multiple Formats',
    description:
      'We design productions to serve audio podcasts, full YouTube video episodes, brand stories, and crisp short-form social cuts simultaneously.',
  },
  {
    index: '04',
    title: 'Built for Creators & Brands Alike',
    description:
      'Independent storytellers and enterprise leadership teams share the same standard of preparation, clarity, and editorial polish.',
  },
];

export function About() {
  useEffect(() => {
    document.title = `About Us — ${BRAND_CONFIG.fullName}`;
  }, []);

  return (
    <div className="w-full overflow-x-clip">
      {/* Hero */}
      <section className="relative flex min-h-[68vh] w-full items-end overflow-hidden bg-[#090B10] pt-32 pb-16 text-white">
        <img
          src={CONTENT_IMAGES.aboutTeam}
          alt="BrandCast by PCV creative production team reviewing footage at studio desk"
          className="absolute inset-0 h-full w-full object-cover object-[50%_38%] opacity-55 transition-transform duration-700 ease-out hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        <div className="bc-hero-scrim absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-sm font-semibold text-[#96C0F0]">About BrandCast by PCV</p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              Where voice, vision, and craft share one room.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              We created BrandCast by PCV to give creators, founders, and organizations a dedicated
              home for conversations that build real trust and lasting presence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <MotionReveal direction="left" className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[#073B78]">Our Story</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10]">
                Built from a belief that great ideas deserve a great stage.
              </h2>
            </MotionReveal>
            <MotionReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#7C8795]"
            >
              <p>
                Too many meaningful conversations are lost to distracting rooms, harsh lighting, and
                inconsistent audio. BrandCast by PCV began with a simple ambition: craft a calm,
                cinema-inspired studio where recording feels natural and every frame reflects the
                caliber of the people inside it.
              </p>
              <p>
                Backed by a disciplined creative production mindset, our studio unites audio clarity,
                composed multi-angle cinematography, and modern brand storytelling—helping voices
                stand out across podcast platforms, YouTube, and social feeds without technical stress.
              </p>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#062B55] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionStaggerGroup className="grid gap-8 md:grid-cols-2">
            <MotionStaggerItem className="rounded-2xl border border-white/15 bg-white/[0.04] p-8 sm:p-12 space-y-5">
              <SoundWave bars={10} heightClass="h-6" colorClass="bg-white/60" />
              <p className="text-sm font-semibold text-[#96C0F0]">Our Vision</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                To set the benchmark for podcast and creative media production.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                We envision a creative ecosystem where independent voices and ambitious brands
                communicate with international-grade sound, design, and narrative confidence—turning
                everyday conversations into enduring media equity.
              </p>
            </MotionStaggerItem>

            <MotionStaggerItem className="rounded-2xl border border-white/15 bg-white/[0.04] p-8 sm:p-12 space-y-5">
              <SoundWave bars={10} heightClass="h-6" colorClass="bg-white/60" />
              <p className="text-sm font-semibold text-[#96C0F0]">Our Mission</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                To make studio-grade storytelling welcoming, repeatable, and effortless.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Every studio layout, recording session, and post-production workflow is crafted to
                save creators time, elevate guest experience, and deliver polished audio and video
                content ready to publish across modern platforms.
              </p>
            </MotionStaggerItem>
          </MotionStaggerGroup>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal direction="up" className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#073B78]">What Makes Us Different?</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10]">
              Precision production without intimidating complexity.
            </h2>
          </MotionReveal>

          <MotionStaggerGroup className="grid gap-6 md:grid-cols-2">
            {DIFFERENCES.map((item) => (
              <MotionStaggerItem
                key={item.index}
                className="rounded-2xl border border-[#090B10]/10 bg-[#F5F7FA] p-8 space-y-3"
              >
                <span className="font-display text-sm font-bold tabular-nums text-[#073B78]">
                  {item.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#090B10]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#7C8795]">
                  {item.description}
                </p>
              </MotionStaggerItem>
            ))}
          </MotionStaggerGroup>
        </div>
      </section>

      {/* Creative Philosophy & Studio Environment */}
      <section className="bg-[#090B10] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <MotionReveal direction="left" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 aspect-[4/3] lg:h-full">
                <StudioVisual
                  variant="plate-edit"
                  imageSrc={CONTENT_IMAGES.aboutPhilosophy}
                  alt="Minimalist creative direction desk with headphones, lens, and notebook"
                  className="h-full w-full"
                />
              </div>
            </MotionReveal>

            <MotionReveal
              direction="right"
              delay={0.08}
              className="flex flex-col justify-center lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-semibold text-[#96C0F0]">Our Creative Philosophy</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Restraint, atmosphere, and honest human connection.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Great media does not rely on loud gimmicks. We favor clean geometry, soft diffused
                lighting, rich neutral textures, and unhurried dialogue—creating timeless episodes
                and brand films that remain compelling long after launch day.
              </p>
              <div className="pt-2">
                <Link
                  to="/studio"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA]"
                >
                  Explore the Studio Environment
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <CTA
        title="Let's Create Something Together."
        description="Bring your next podcast season, executive interview, or brand film into the BrandCast by PCV studio."
        primaryLabel="Book a Session"
        primaryTo="/book"
        secondaryLabel="View Our Services"
        secondaryTo="/services"
      />
    </div>
  );
}

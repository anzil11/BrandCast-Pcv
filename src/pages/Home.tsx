import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import {
  BRAND_CONFIG,
  CONTENT_IMAGES,
  HOW_IT_WORKS,
  PORTFOLIO_PROJECTS,
  SERVICES,
  WHY_CHOOSE_BRANDCAST,
  type PortfolioProject,
} from '../data/siteData';
import { HeroSlider } from '../components/HeroSlider';
import { NewsTicker } from '../components/NewsTicker';
import { StudioVisual } from '../components/StudioVisual';
import { StudioShowcaseHighlight } from '../components/StudioShowcaseHighlight';
import { ServiceCard } from '../components/ServiceCard';
import { PortfolioCard } from '../components/PortfolioCard';
import { VideoPreviewModal } from '../components/VideoPreviewModal';
import { MotionReveal, MotionStaggerGroup, MotionStaggerItem } from '../components/SectionMotion';
import { CTA } from '../components/CTA';

export function Home() {
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    document.title = `${BRAND_CONFIG.fullName} — ${BRAND_CONFIG.tagline}`;
  }, []);

  const homeServices = SERVICES.filter((s) => s.featuredOnHome);
  const featuredWork = PORTFOLIO_PROJECTS.slice(0, 4);

  return (
    <div className="w-full overflow-x-clip">
      {/* ─── HERO SLIDER ─── */}
      <HeroSlider />

      {/* ─── BROADCAST NEWS-STYLE AUTO TICKER ─── */}
      <NewsTicker />

      {/* ─── STUDIO INTRODUCTION ─── */}
      <section id="studio-intro" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <MotionReveal
              direction="left"
              className="flex flex-col justify-center lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-semibold text-[#073B78]">Introducing BrandCast by PCV</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10] leading-[1.1]">
                A creative atmosphere engineered for meaningful conversations.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#7C8795]">
                BrandCast by PCV is a dedicated podcast recording studio and creative media
                production space designed for founders, business leaders, creators, and brands
                who value clarity in both sound and image.
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#7C8795]">
                From the warmth of our acoustically draped recording room to our balanced
                lighting and multi-angle framing, every detail is prepared so you can step in,
                forget the technical pressure, and focus purely on your story.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073B78] transition-colors hover:text-[#14569A]"
                >
                  Discover Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#090B10]/10 aspect-[4/3] lg:h-full">
                <StudioVisual
                  variant="plate-corporate"
                  imageSrc={CONTENT_IMAGES.introConversation}
                  alt="Host and guest recording a podcast conversation with boom microphones, softbox lighting, and multi-angle cameras under pleated acoustic drapery"
                  className="h-full w-full"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ─── PODCAST STUDIO SHOWCASE (FLAGSHIP HIGHLIGHT) ─── */}
      <StudioShowcaseHighlight />

      {/* ─── OUR SERVICES ─── */}
      <section className="bg-[#F5F7FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal
            direction="up"
            className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 lg:mb-16"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#073B78]">Our Services</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10]">
                Full-service creative media and digital marketing.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#073B78] transition-colors hover:text-[#14569A] whitespace-nowrap"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <MotionStaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <MotionStaggerItem key={service.id}>
                <ServiceCard service={service} compact />
              </MotionStaggerItem>
            ))}
          </MotionStaggerGroup>
        </div>
      </section>

      {/* ─── WHY CHOOSE BRANDCAST? ─── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <MotionReveal
              direction="left"
              className="lg:col-span-5 space-y-5 lg:sticky lg:top-28 lg:self-start"
            >
              <p className="text-sm font-semibold text-[#073B78]">Why Choose BrandCast?</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10]">
                Every session is built around clarity, comfort, and lasting media value.
              </h2>
              <p className="text-base leading-relaxed text-[#7C8795]">
                Whether you are recording your first episode or producing a recurring corporate
                series, our space and production approach remove friction from the creative process.
              </p>
              <div className="pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#062B55]"
                >
                  Enquire About Studio Time
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>

            <MotionStaggerGroup className="lg:col-span-7 divide-y divide-[#090B10]/10 border-t border-b border-[#090B10]/10">
              {WHY_CHOOSE_BRANDCAST.map((item) => (
                <MotionStaggerItem
                  key={item.index}
                  className="grid gap-3 py-7 sm:grid-cols-12 sm:items-start"
                >
                  <span className="font-display text-sm font-bold tabular-nums text-[#073B78] sm:col-span-2">
                    {item.index}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-[#090B10]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#7C8795]">
                      {item.description}
                    </p>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>
          </div>
        </div>
      </section>

      {/* ─── FEATURED WORK ─── */}
      <section className="bg-[#F5F7FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal
            direction="up"
            className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 lg:mb-16"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#073B78]">Featured Work</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#090B10]">
                Formats and visual blueprints crafted in our studio.
              </h2>
              <p className="text-sm text-[#7C8795]">
                Sample showcase concepts displayed below — ready to be replaced with published BrandCast client episodes and films.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#073B78] hover:text-[#14569A] whitespace-nowrap"
            >
              View Full Portfolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <MotionStaggerGroup className="grid gap-6 md:grid-cols-2">
            {featuredWork.map((project) => (
              <MotionStaggerItem key={project.slug}>
                <PortfolioCard project={project} onPreview={setPreviewProject} />
              </MotionStaggerItem>
            ))}
          </MotionStaggerGroup>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="bg-[#062B55] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal direction="up" className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#96C0F0]">How It Works</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              From idea to published story in five clear steps.
            </h2>
          </MotionReveal>

          <MotionStaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item) => (
              <MotionStaggerItem
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm"
              >
                <div>
                  <span className="font-display text-3xl font-extrabold tabular-nums text-white/35">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                    {item.description}
                  </p>
                </div>
              </MotionStaggerItem>
            ))}
          </MotionStaggerGroup>
        </div>
      </section>

      {/* ─── CLIENT VOICES (HONEST, NO FAKE TESTIMONIALS) ─── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <MotionReveal
            direction="zoom"
            className="rounded-2xl border border-[#090B10]/10 bg-[#F5F7FA] p-8 sm:p-12 lg:p-16"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-semibold text-[#073B78]">Client Testimonials</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#090B10]">
                  Built on real creator partnerships.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#7C8795]">
                  Verified client stories and feedback will be published in this space as BrandCast
                  by PCV releases upcoming seasons. We never display fabricated quotes or placeholder logos.
                </p>
              </div>
              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-dashed border-[#073B78]/25 bg-white p-6">
                  <MessageSquareQuote className="h-5 w-5 text-[#073B78]" />
                  <p className="mt-4 font-display text-base font-bold text-[#090B10]">
                    Podcast Creator Story
                  </p>
                  <p className="mt-2 text-sm text-[#7C8795]">
                    Editable testimonial slot reserved for a real host or creator reflection following studio launch.
                  </p>
                </div>
                <div className="rounded-xl border border-dashed border-[#073B78]/25 bg-white p-6">
                  <MessageSquareQuote className="h-5 w-5 text-[#073B78]" />
                  <p className="mt-4 font-display text-base font-bold text-[#090B10]">
                    Brand Partner Reflection
                  </p>
                  <p className="mt-2 text-sm text-[#7C8795]">
                    Editable testimonial slot reserved for an authentic business or corporate media collaboration.
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <CTA
        title="Ready to Bring Your Voice to Life?"
        description="Reserve an enquiry slot at BrandCast by PCV and step into a studio crafted for compelling conversations and crisp visual storytelling."
        primaryLabel="Book Your Studio Session"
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

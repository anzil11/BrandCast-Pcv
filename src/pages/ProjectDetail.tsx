import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import { BRAND_CONFIG, PORTFOLIO_PROJECTS } from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import {
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from '../components/SectionMotion';
import { StudioVisual } from '../components/StudioVisual';
import { CTA } from '../components/CTA';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = project
      ? `${project.title} — ${BRAND_CONFIG.fullName}`
      : `Project Not Found — ${BRAND_CONFIG.fullName}`;
  }, [project]);

  if (!project) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#090B10]">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#7C8795]">
          The requested showcase project could not be located.
        </p>
        <Link
          to="/portfolio"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#062B55]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  const related = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="w-full overflow-x-clip">
      <section className="bg-[#090B10] pt-30 pb-16 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-medium text-[#96C0F0]">
                {project.category} · {project.duration} · {project.year}
              </p>
              <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-white">
                {project.title}
              </h1>
              <p className="text-base text-white/75">{project.client}</p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to={`/book?service=${encodeURIComponent(project.category === 'Social Media Content' ? 'Social Media Marketing' : 'Video Production')}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#073B78] hover:bg-[#F5F7FA]"
              >
                Produce Something Similar
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
          {/* Media Embed / Showcase */}
          <MotionReveal direction="zoom" className="overflow-hidden rounded-2xl border border-[#090B10]/10 bg-[#090B10] aspect-video">
            {project.youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0`}
                title={project.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="relative h-full w-full">
                <StudioVisual variant={project.visual} imageSrc={project.imageSrc} alt={project.title} className="h-full w-full" />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B10]/50 px-6 text-center text-white">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#073B78]/90">
                    <Play className="ml-1 h-6 w-6 fill-white" />
                  </div>
                  <p className="font-display text-lg font-bold">Sample Showcase Placeholder</p>
                  <p className="mt-1 max-w-md text-xs sm:text-sm text-white/80">
                    Add a real YouTube video ID to embed your published episode or film directly inside this page.
                  </p>
                </div>
              </div>
            )}
          </MotionReveal>

          {/* Overview + Deliverables */}
          <div className="grid gap-12 lg:grid-cols-12">
            <MotionReveal direction="left" className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#090B10]">
                Project Overview
              </h2>
              <p className="text-base leading-relaxed text-[#7C8795]">
                {project.overview}
              </p>
            </MotionReveal>

            <MotionReveal direction="right" delay={0.08} className="lg:col-span-5 rounded-2xl bg-[#F5F7FA] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#090B10]">
                Deliverables
              </h2>
              <ul className="space-y-3 text-sm text-[#7C8795]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#073B78]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>

          {/* More Projects */}
          <div className="border-t border-[#090B10]/10 pt-14">
            <MotionReveal direction="up">
              <h2 className="font-display text-2xl font-extrabold text-[#090B10] mb-8">
                More Showcase Formats
              </h2>
            </MotionReveal>
            <MotionStaggerGroup className="grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <MotionStaggerItem key={item.slug}>
                  <Link
                    to={`/portfolio/${item.slug}`}
                    className="group block h-full overflow-hidden rounded-xl border border-[#090B10]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <StudioVisual
                        variant={item.visual}
                        imageSrc={item.imageSrc}
                        alt={item.title}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#7C8795]">{item.category}</p>
                      <p className="mt-1 font-display text-lg font-bold text-[#090B10] group-hover:text-[#073B78] transition-colors">
                        {item.title}
                      </p>
                    </div>
                  </Link>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Record Your Next Episode?"
        description="Book a studio session enquiry with BrandCast by PCV and build your own signature media format."
        primaryLabel="Book a Session"
        primaryTo="/book"
      />
    </div>
  );
}

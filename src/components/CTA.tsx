import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '../data/siteData';
import { SoundWave } from './SoundWave';
import { MotionReveal } from './SectionMotion';

interface CTAProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  showWhatsApp?: boolean;
}

export function CTA({
  title,
  description,
  primaryLabel,
  primaryTo = '/book',
  secondaryLabel,
  secondaryTo,
  showWhatsApp = true,
}: CTAProps) {
  return (
    <section className="relative overflow-hidden bg-[#062B55] text-white">
      <div className="bc-gradient-bg relative">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#090B10]/45 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <MotionReveal direction="up" className="mx-auto flex max-w-3xl flex-col items-center text-center gap-6">
            <SoundWave bars={14} heightClass="h-7" colorClass="bg-white/60" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              {title}
            </h2>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
              {description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to={primaryTo}
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap"
                >
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              {secondaryLabel && secondaryTo && (
                <Link
                  to={secondaryTo}
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  {secondaryLabel}
                </Link>
              )}

              {showWhatsApp && (
                <a
                  href={getWhatsAppUrl('Hello BrandCast by PCV, I would like to book a studio session or learn more about your services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bc-focus-ring inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

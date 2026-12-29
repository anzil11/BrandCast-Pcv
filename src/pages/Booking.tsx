import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, CONTENT_IMAGES, getWhatsAppUrl } from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { MotionReveal } from '../components/SectionMotion';
import { BookingForm } from '../components/BookingForm';
import { StudioVisual } from '../components/StudioVisual';

export function Booking() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  useEffect(() => {
    document.title = `Book a Session — ${BRAND_CONFIG.fullName}`;
  }, []);

  return (
    <div className="w-full overflow-x-clip">
      {/* Booking Hero */}
      <section className="bg-[#090B10] pt-32 pb-16 lg:pt-38 lg:pb-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-sm font-semibold text-[#96C0F0]">Book a Studio Session</p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              Plan your next recording at BrandCast by PCV.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
              Tell us about your show, team size, and preferred schedule. Every submission is
              reviewed as an enquiry request before confirming studio availability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="bg-[#F5F7FA] py-14 lg:py-22">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Form Column */}
            <MotionReveal direction="left" className="lg:col-span-8">
              <BookingForm initialService={initialService} />
            </MotionReveal>

            {/* Studio Summary Column */}
            <MotionReveal direction="right" delay={0.08} className="lg:col-span-4">
              <aside className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#090B10]/10 bg-white">
                <div className="aspect-[16/10] w-full">
                  <StudioVisual
                    variant="plate-edit"
                    imageSrc={CONTENT_IMAGES.aboutPhilosophy}
                    alt="Studio headphones, lens, and planning notebook prepared for a recording session"
                    className="h-full w-full"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#090B10]">
                    What Happens Next?
                  </h2>
                  <ol className="space-y-2.5 text-sm text-[#7C8795]">
                    <li className="flex gap-3">
                      <span className="font-semibold tabular-nums text-[#073B78]">01</span>
                      <span>We review your session format, date, and participant count.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold tabular-nums text-[#073B78]">02</span>
                      <span>Our team contacts you via email, phone, or WhatsApp to confirm availability.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold tabular-nums text-[#073B78]">03</span>
                      <span>The studio is pre-lit and prepared prior to your arrival.</span>
                    </li>
                  </ol>
                </div>
              </div>

              <div className="rounded-2xl bg-[#062B55] p-6 text-white space-y-4">
                <h2 className="font-display text-lg font-bold text-white">
                  Direct Studio Enquiry
                </h2>
                <ul className="space-y-3 text-sm text-white/80">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#96C0F0]" />
                    <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white break-all">
                      {BRAND_CONFIG.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#96C0F0]" />
                    <a href={`tel:${BRAND_CONFIG.phone.replace(/[^+\d]/g, '')}`} className="hover:text-white">
                      {BRAND_CONFIG.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#96C0F0]" />
                    <span>{BRAND_CONFIG.addressHours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#96C0F0]" />
                    <span>
                      {BRAND_CONFIG.addressLine1}, {BRAND_CONFIG.addressLine2}
                    </span>
                  </li>
                </ul>

                <a
                  href={getWhatsAppUrl('Hello BrandCast by PCV, I would like to enquire about available podcast studio recording slots.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
              </aside>
            </MotionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

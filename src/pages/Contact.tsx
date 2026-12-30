import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../data/siteData';
import { EASE_EDITORIAL } from '../animations/motionVariants';
import { MotionReveal } from '../components/SectionMotion';
import { BrandLogo } from '../components/BrandLogo';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitted' | 'error'>('idle');

  useEffect(() => {
    document.title = `Contact Us — ${BRAND_CONFIG.fullName}`;
  }, []);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormData, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
  };

  const inputBase =
    'w-full rounded-lg border bg-[#F5F7FA] px-4 py-3 text-sm text-[#090B10] placeholder:text-[#7C8795]/80 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14569A]/35';

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND_CONFIG.mapsSearchQuery)}`;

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
            <p className="text-sm font-semibold text-[#96C0F0]">Contact Us</p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              Let's start the conversation.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
              Reach out for podcast studio enquiries, production collaborations, custom corporate
              projects, or private studio visits. Contact details below are editable placeholders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-[#F5F7FA] py-14 lg:py-22">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Contact Details */}
            <MotionReveal direction="left" className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#090B10]/10 bg-white p-7 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-extrabold text-[#090B10]">
                  Studio Information
                </h2>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#073B78]/8 text-[#073B78]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#090B10]">Email</p>
                      <a
                        href={`mailto:${BRAND_CONFIG.email}`}
                        className="text-[#7C8795] hover:text-[#073B78] break-all"
                      >
                        {BRAND_CONFIG.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#073B78]/8 text-[#073B78]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#090B10]">Phone</p>
                      <div className="flex flex-col">
                        {BRAND_CONFIG.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                            className="text-[#7C8795] hover:text-[#073B78]"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#073B78]/8 text-[#073B78]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#090B10]">Studio Address</p>
                      <p className="text-[#7C8795]">
                        {BRAND_CONFIG.addressLine1}
                        <br />
                        {BRAND_CONFIG.addressLine2}
                        <br />
                        <span className="text-xs">{BRAND_CONFIG.addressHours}</span>
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="pt-2 flex flex-col gap-3">
                  <a
                    href={getWhatsAppUrl('Hello BrandCast by PCV, I would like to connect regarding your studio.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#073B78] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#062B55]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                </div>

                {/* Socials */}
                <div className="border-t border-[#090B10]/10 pt-5">
                  <p className="text-xs font-semibold text-[#7C8795] mb-3">Follow BrandCast by PCV</p>
                  <div className="flex items-center gap-3">
                    <a
                      href={BRAND_CONFIG.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#090B10]/12 text-[#090B10] transition-colors hover:border-[#073B78] hover:bg-[#073B78] hover:text-white"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href={BRAND_CONFIG.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#090B10]/12 text-[#090B10] transition-colors hover:border-[#073B78] hover:bg-[#073B78] hover:text-white"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                    <a
                      href={BRAND_CONFIG.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#090B10]/12 text-[#090B10] transition-colors hover:border-[#073B78] hover:bg-[#073B78] hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={BRAND_CONFIG.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#090B10]/12 text-[#090B10] transition-colors hover:border-[#073B78] hover:bg-[#073B78] hover:text-white"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Studio Location Card (external Google Maps link without requiring API key) */}
              <div className="relative overflow-hidden rounded-2xl border border-[#090B10]/10 bg-[#062B55] p-7 text-white">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="bc-map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#FFFFFF" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#bc-map-grid)" />
                </svg>

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <BrandLogo variant="light" size="sm" />
                    <MapPin className="h-5 w-5 text-[#96C0F0]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">Studio Location Map</h3>
                    <p className="mt-1 text-sm text-white/75">
                      Interactive map embed is disabled until a Google Maps API key is connected.
                      Update the editable studio address in configuration or open directions directly in Google Maps.
                    </p>
                  </div>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA]"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </MotionReveal>

            {/* Contact Form */}
            <MotionReveal direction="right" delay={0.08} className="lg:col-span-7">
              {status === 'submitted' ? (
                <div className="rounded-2xl border border-[#073B78]/20 bg-white p-8 sm:p-10 shadow-[0_12px_36px_rgba(6,43,85,0.06)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073B78] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-extrabold text-[#090B10]">
                    Message Recorded
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#7C8795] leading-relaxed">
                    Thank you, <span className="font-semibold text-[#090B10]">{form.name}</span>. Your message has been validated locally. Because no email backend is connected yet, please reach us directly via WhatsApp or email for an immediate response.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={getWhatsAppUrl(`Hello BrandCast by PCV, my name is ${form.name}. ${form.message}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#062B55]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
                      }}
                      className="inline-flex items-center rounded-lg border border-[#090B10]/15 px-5 py-3 text-sm font-semibold text-[#090B10] hover:bg-[#F5F7FA]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#090B10]/10 bg-white p-7 sm:p-10 shadow-[0_12px_36px_rgba(6,43,85,0.05)]"
                >
                  <div className="mb-8 border-b border-[#090B10]/10 pb-6">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#090B10]">
                      Send a Message
                    </h2>
                    <p className="mt-2 text-sm text-[#7C8795]">
                      Have a question about our studio setup, production workflows, or availability? Write to us below.
                    </p>
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-lg border border-[#073B78]/30 bg-[#073B78]/5 p-4 text-sm text-[#062B55]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#073B78]" />
                      <span>Please complete the required fields below.</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="c-name" className="block text-sm font-medium text-[#090B10]">
                        Your Name <span className="text-[#073B78]">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Full name"
                        className={`${inputBase} ${errors.name ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
                      />
                      {errors.name && <p className="text-xs font-medium text-[#073B78]">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="c-email" className="block text-sm font-medium text-[#090B10]">
                        Email Address <span className="text-[#073B78]">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, email: e.target.value }));
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className={`${inputBase} ${errors.email ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
                      />
                      {errors.email && <p className="text-xs font-medium text-[#073B78]">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="c-phone" className="block text-sm font-medium text-[#090B10]">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+1 (000) 000-0000"
                        className={`${inputBase} border-[#090B10]/12 focus:border-[#073B78]`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="c-subject" className="block text-sm font-medium text-[#090B10]">
                        Subject
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                        placeholder="Podcast studio, corporate video, etc."
                        className={`${inputBase} border-[#090B10]/12 focus:border-[#073B78]`}
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="c-message" className="block text-sm font-medium text-[#090B10]">
                        Message <span className="text-[#073B78]">*</span>
                      </label>
                      <textarea
                        id="c-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, message: e.target.value }));
                          if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder="Share how we can help bring your podcast or media project to life."
                        className={`${inputBase} resize-y ${errors.message ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
                      />
                      {errors.message && <p className="text-xs font-medium text-[#073B78]">{errors.message}</p>}
                    </div>
                  </div>

                  <div className="mt-8">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="bc-focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-[#073B78] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#062B55]"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </motion.button>
                  </div>
                </form>
              )}
            </MotionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { getWhatsAppUrl, SERVICES } from '../data/siteData';

interface BookingFormProps {
  initialService?: string;
}

interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  participants: string;
  requirements: string;
}

const TIME_SLOTS = [
  'Morning (09:00 – 12:00)',
  'Midday (12:00 – 15:00)',
  'Afternoon (15:00 – 18:00)',
  'Evening (18:00 – 21:00)',
  'Flexible / Discuss Time',
];

export function BookingForm({ initialService = '' }: BookingFormProps) {
  const defaultService = SERVICES.some((s) => s.title === initialService)
    ? initialService
    : '';

  const [form, setForm] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: defaultService,
    preferredDate: '',
    preferredTime: '',
    participants: '2',
    requirements: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitted' | 'error'>('idle');

  const validate = (): boolean => {
    const next: Partial<Record<keyof BookingFormData, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d]/g, '').length < 7) {
      next.phone = 'Please enter a reachable phone number.';
    }
    if (!form.service) {
      next.service = 'Please choose the service you require.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select your preferred date.';
    }
    if (!form.preferredTime) {
      next.preferredTime = 'Please select a preferred time window.';
    }
    const count = Number(form.participants);
    if (!form.participants || Number.isNaN(count) || count < 1 || count > 20) {
      next.participants = 'Enter between 1 and 20 participants.';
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

  const handleChange = (field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const whatsappSummary = `Hello BrandCast by PCV, I would like to enquire about booking a studio session.\n\nName: ${form.fullName || '[Your Name]'}\nCompany/Brand: ${form.company || 'N/A'}\nService: ${form.service || '[Select Service]'}\nPreferred Date: ${form.preferredDate || '[Date]'}\nPreferred Time: ${form.preferredTime || '[Time]'}\nParticipants: ${form.participants || '2'}\nNotes: ${form.requirements || 'None'}`;

  if (status === 'submitted') {
    return (
      <div className="rounded-2xl border border-[#073B78]/20 bg-white p-8 sm:p-10 shadow-[0_12px_36px_rgba(6,43,85,0.06)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073B78] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-[#090B10]">
          Enquiry Received — Availability Pending
        </h3>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#7C8795]">
          Thank you, <span className="font-semibold text-[#090B10]">{form.fullName}</span>. Your booking enquiry for{' '}
          <span className="font-semibold text-[#090B10]">{form.service}</span> on{' '}
          <span className="font-semibold text-[#090B10]">{form.preferredDate}</span> ({form.preferredTime}) has been recorded locally.
        </p>
        <p className="mt-3 rounded-lg bg-[#F5F7FA] border border-[#090B10]/10 p-4 text-xs sm:text-sm text-[#090B10]">
          <strong>Important note:</strong> Submitting this form does <em>not</em> confirm a studio reservation. No live booking backend is connected yet — please send your enquiry via WhatsApp or email to finalize availability with the BrandCast by PCV team.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#073B78] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#062B55]"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setForm({
                fullName: '',
                email: '',
                phone: '',
                company: '',
                service: '',
                preferredDate: '',
                preferredTime: '',
                participants: '2',
                requirements: '',
              });
            }}
            className="inline-flex items-center rounded-lg border border-[#090B10]/15 px-5 py-3 text-sm font-semibold text-[#090B10] transition-colors hover:bg-[#F5F7FA]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border bg-[#F5F7FA] px-4 py-3 text-sm text-[#090B10] placeholder:text-[#7C8795]/80 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14569A]/35';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#090B10]/10 bg-white p-6 sm:p-10 shadow-[0_12px_36px_rgba(6,43,85,0.05)]"
    >
      <div className="mb-8 border-b border-[#090B10]/10 pb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#090B10]">
          Studio Booking Enquiry
        </h2>
        <p className="mt-2 text-sm text-[#7C8795]">
          Share your session requirements below. This is a booking enquiry only — our team will confirm studio availability directly.
        </p>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-[#073B78]/30 bg-[#073B78]/5 p-4 text-sm text-[#062B55]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#073B78]" />
          <span>Please review the highlighted fields and try submitting again.</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="block text-sm font-medium text-[#090B10]">
            Full Name <span className="text-[#073B78]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${errors.fullName ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          />
          {errors.fullName && <p className="text-xs font-medium text-[#073B78]">{errors.fullName}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-medium text-[#090B10]">
            Email Address <span className="text-[#073B78]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="name@company.com"
            className={`${inputBase} ${errors.email ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          />
          {errors.email && <p className="text-xs font-medium text-[#073B78]">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-sm font-medium text-[#090B10]">
            Phone Number <span className="text-[#073B78]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (000) 000-0000"
            className={`${inputBase} ${errors.phone ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          />
          {errors.phone && <p className="text-xs font-medium text-[#073B78]">{errors.phone}</p>}
        </div>

        {/* Company / Brand */}
        <div className="space-y-1.5">
          <label htmlFor="company" className="block text-sm font-medium text-[#090B10]">
            Company / Brand
          </label>
          <input
            id="company"
            type="text"
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Organization or show name"
            className={`${inputBase} border-[#090B10]/12 focus:border-[#073B78]`}
          />
        </div>

        {/* Required Service */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="service" className="block text-sm font-medium text-[#090B10]">
            Required Service <span className="text-[#073B78]">*</span>
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className={`${inputBase} ${errors.service ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          >
            <option value="">Select a studio service</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          {errors.service && <p className="text-xs font-medium text-[#073B78]">{errors.service}</p>}
        </div>

        {/* Preferred Date */}
        <div className="space-y-1.5">
          <label htmlFor="preferredDate" className="block text-sm font-medium text-[#090B10]">
            Preferred Date <span className="text-[#073B78]">*</span>
          </label>
          <input
            id="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={(e) => handleChange('preferredDate', e.target.value)}
            className={`${inputBase} ${errors.preferredDate ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          />
          {errors.preferredDate && <p className="text-xs font-medium text-[#073B78]">{errors.preferredDate}</p>}
        </div>

        {/* Preferred Time */}
        <div className="space-y-1.5">
          <label htmlFor="preferredTime" className="block text-sm font-medium text-[#090B10]">
            Preferred Time <span className="text-[#073B78]">*</span>
          </label>
          <select
            id="preferredTime"
            value={form.preferredTime}
            onChange={(e) => handleChange('preferredTime', e.target.value)}
            className={`${inputBase} ${errors.preferredTime ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          >
            <option value="">Select a time window</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && <p className="text-xs font-medium text-[#073B78]">{errors.preferredTime}</p>}
        </div>

        {/* Number of Participants */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="participants" className="block text-sm font-medium text-[#090B10]">
            Number of Participants <span className="text-[#073B78]">*</span>
          </label>
          <input
            id="participants"
            type="number"
            min={1}
            max={20}
            value={form.participants}
            onChange={(e) => handleChange('participants', e.target.value)}
            className={`${inputBase} tabular-nums sm:max-w-xs ${errors.participants ? 'border-[#073B78] bg-white' : 'border-[#090B10]/12 focus:border-[#073B78]'}`}
          />
          {errors.participants && <p className="text-xs font-medium text-[#073B78]">{errors.participants}</p>}
        </div>

        {/* Additional Requirements */}
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="requirements" className="block text-sm font-medium text-[#090B10]">
            Additional Requirements
          </label>
          <textarea
            id="requirements"
            rows={4}
            value={form.requirements}
            onChange={(e) => handleChange('requirements', e.target.value)}
            placeholder="Tell us about your show concept, episode length, camera needs, editing requirements, or custom branding."
            className={`${inputBase} border-[#090B10]/12 focus:border-[#073B78] resize-y`}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <motion.button
          type="submit"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="bc-focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-[#073B78] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#062B55] whitespace-nowrap"
        >
          <Send className="h-4 w-4" />
          Submit Enquiry
        </motion.button>

        <a
          href={getWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="bc-focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-[#073B78]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire via WhatsApp
        </a>
      </div>

      <p className="mt-4 text-xs text-[#7C8795]">
        Submitting this form sends an enquiry request only and does not guarantee a confirmed reservation.
      </p>
    </form>
  );
}

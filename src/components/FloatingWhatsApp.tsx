import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={getWhatsAppUrl('Hello BrandCast by PCV, I would like to enquire about your podcast studio and production services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="bc-focus-ring fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#073B78] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(6,43,85,0.4)] border border-white/20 transition-colors hover:bg-[#14569A]"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
    </motion.a>
  );
}

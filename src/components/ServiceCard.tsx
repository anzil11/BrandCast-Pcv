import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { type ServiceItem } from '../data/siteData';
import { StudioVisual } from './StudioVisual';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#090B10]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,43,85,0.08)]"
    >
      <div className={`relative overflow-hidden ${compact ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
        <StudioVisual
          variant={service.visual}
          imageSrc={service.imageSrc}
          alt={service.title}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.08]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#7C8795]">
          <span className="font-semibold tabular-nums text-[#073B78]">{service.index}</span>
          <span>BrandCast Studio Service</span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#090B10]">
          {service.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#7C8795]">
          {service.shortDescription}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-[#090B10]/8 pt-4">
          <Link
            to={compact ? `/services#${service.id}` : `/book?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073B78] transition-colors hover:text-[#14569A]"
          >
            {compact ? 'Explore Service' : 'Enquire Now'}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { type GalleryItem } from '../data/siteData';
import { StudioVisual } from './StudioVisual';
import { LightboxModal } from './LightboxModal';

interface StudioGalleryProps {
  items: GalleryItem[];
  columnsClass?: string;
  showCaptions?: boolean;
}

export function StudioGallery({
  items,
  columnsClass = 'sm:grid-cols-2 lg:grid-cols-3',
  showCaptions = true,
}: StudioGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className={`grid gap-6 ${columnsClass}`}>
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            layout
            type="button"
            onClick={() => setActiveIndex(idx)}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="group bc-focus-ring flex h-full flex-col overflow-hidden rounded-2xl border border-[#090B10]/10 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,43,85,0.09)]"
          >
            {/* Uniform 4:3 image frame — guarantees perfectly aligned rows with zero gaps */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090B10]">
              <StudioVisual
                variant={item.visual}
                imageSrc={item.imageSrc}
                alt={item.title}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.06]"
              />
              <div className="bc-card-scrim pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-65" />
              <div className="pointer-events-none absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#090B10]/65 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
            </div>

            {showCaptions && (
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#7C8795]">
                    {String(idx + 1).padStart(2, '0')} · {item.category}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#090B10] group-hover:text-[#073B78] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-[#7C8795]">
                  {item.caption}
                </p>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(next) => setActiveIndex(next)}
      />
    </>
  );
}

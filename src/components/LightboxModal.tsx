import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type GalleryItem } from '../data/siteData';
import { StudioVisual } from './StudioVisual';
import { modalBackdropVariants, modalContentVariants } from '../animations/motionVariants';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090B10]/95 p-4 sm:p-6 lg:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col gap-4"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="text-xs font-medium text-white/60 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {activeItem.category}
                </p>
                <h3 className="truncate font-display text-lg sm:text-xl font-bold">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Visual Frame */}
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#090B10] aspect-[16/10] w-full">
              <StudioVisual
                key={activeItem.id}
                variant={activeItem.visual}
                imageSrc={activeItem.imageSrc}
                alt={activeItem.title}
                className="h-full w-full"
                priority
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#090B10]/70 text-white border border-white/20 backdrop-blur-sm transition-colors hover:bg-[#073B78]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#090B10]/70 text-white border border-white/20 backdrop-blur-sm transition-colors hover:bg-[#073B78]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <p className="text-sm text-white/75 text-center sm:text-left">
              {activeItem.caption}
            </p>

            {/* Thumbnail Strip */}
            {items.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {items.map((thumb, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`View ${thumb.title}`}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md border transition-all ${
                        isCurrent
                          ? 'border-white ring-2 ring-[#14569A] opacity-100'
                          : 'border-white/15 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <StudioVisual
                        variant={thumb.visual}
                        imageSrc={thumb.imageSrc}
                        alt={thumb.title}
                        className="h-full w-full"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

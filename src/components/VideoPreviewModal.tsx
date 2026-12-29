import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { type PortfolioProject } from '../data/siteData';
import { StudioVisual } from './StudioVisual';
import { modalBackdropVariants, modalContentVariants } from '../animations/motionVariants';

interface VideoPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function VideoPreviewModal({ project, onClose }: VideoPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090B10]/90 p-4 sm:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#090B10] text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs text-white/60">
                  {project.category} · {project.duration} · {project.year}
                </p>
                <h3 className="mt-0.5 truncate font-display text-lg sm:text-xl font-bold text-white">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video / Embed Frame */}
            <div className="relative aspect-video w-full bg-[#062B55]">
              {project.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                  title={project.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="relative h-full w-full">
                  <StudioVisual
                    variant={project.visual}
                    imageSrc={project.imageSrc}
                    alt={project.title}
                    className="h-full w-full"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B10]/60 px-6 text-center backdrop-blur-[2px]">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#073B78]/90 text-white shadow-xl">
                      <Play className="ml-1 h-6 w-6 fill-white" />
                    </div>
                    <p className="font-display text-lg font-bold text-white">
                      YouTube Showcase Slot Ready
                    </p>
                    <p className="mt-1.5 max-w-md text-xs sm:text-sm text-white/75">
                      Add a real YouTube video ID to this project inside site configuration to play it directly here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer details */}
            <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm text-white/75">{project.summary}</p>
              <div className="flex shrink-0 items-center gap-3">
                <Link
                  to={`/portfolio/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#073B78] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap"
                >
                  View Project Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { type PortfolioProject } from '../data/siteData';
import { StudioVisual } from './StudioVisual';

interface PortfolioCardProps {
  project: PortfolioProject;
  onPreview: (project: PortfolioProject) => void;
  aspectClass?: string;
}

export function PortfolioCard({
  project,
  onPreview,
  aspectClass = 'aspect-[16/11]',
}: PortfolioCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-[#090B10]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(6,43,85,0.1)]"
    >
      <div className={`relative w-full overflow-hidden bg-[#090B10] ${aspectClass}`}>
        <StudioVisual
          variant={project.visual}
          imageSrc={project.imageSrc}
          alt={project.title}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.06]"
        />
        <div className="bc-card-scrim pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

        <button
          type="button"
          onClick={() => onPreview(project)}
          aria-label={`Preview ${project.title}`}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          <span className="flex h-13 w-13 items-center justify-center rounded-full border border-white/40 bg-[#090B10]/55 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#073B78] group-hover:border-white">
            <Play className="ml-0.5 h-5 w-5 fill-white" />
          </span>
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-xs font-medium text-white/75">
            {project.category} · {project.duration}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#090B10]">
          <Link to={`/portfolio/${project.slug}`} className="hover:text-[#073B78] transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-[#7C8795]">
          {project.client} · {project.year}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#7C8795]">
          {project.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#090B10]/8 pt-4">
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="text-xs font-semibold text-[#073B78] hover:text-[#14569A] transition-colors"
          >
            Watch Preview
          </button>
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#090B10] hover:text-[#073B78] transition-colors"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

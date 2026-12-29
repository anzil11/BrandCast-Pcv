import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';

interface TickerItem {
  label: string;
  to: string;
}

const TICKER_ITEMS: TickerItem[] = [
  { label: 'Podcast Recording', to: '/studio' },
  { label: 'Video Podcast Production', to: '/studio' },
  { label: 'Social Media Marketing', to: '/services#social-media-marketing' },
  { label: 'Digital Advertising', to: '/services#digital-advertising' },
  { label: 'Branding & Graphic Design', to: '/services#branding-and-graphic-design' },
  { label: 'Video Production', to: '/services#video-production' },
  { label: 'Website Development', to: '/services#website-development' },
  { label: 'SEO Services', to: '/services#seo-services' },
];

function TickerSequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="bc-news-track flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {TICKER_ITEMS.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex shrink-0 items-center">
          <Link
            to={item.to}
            tabIndex={hidden ? -1 : 0}
            className="px-6 py-3 font-display text-xs sm:text-[13px] font-bold tracking-wide text-white/95 transition-colors hover:text-[#96C0F0] whitespace-nowrap"
          >
            {item.label}
          </Link>
          <span
            className="h-1.5 w-1.5 rotate-45 bg-[#14569A] ring-1 ring-white/40 shrink-0"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Broadcast news-channel style continuous auto-scrolling ticker bar.
 * Uses two identical flex tracks translated by -100% for a completely seamless loop.
 */
export function NewsTicker() {
  return (
    <div
      className="bc-news-ticker relative flex w-full items-stretch overflow-hidden border-t border-b border-white/15 bg-[#062B55] text-white"
      role="region"
      aria-label="BrandCast services ticker"
    >
      {/* Fixed Broadcast Anchor Label on Left */}
      <div className="relative z-20 flex shrink-0 items-center gap-2.5 bg-[#073B78] px-4 sm:px-6 py-3 shadow-[8px_0_24px_rgba(9,11,16,0.45)] border-r border-white/15">
        <Radio className="h-3.5 w-3.5 text-[#96C0F0] shrink-0" aria-hidden="true" />
        <span className="font-display text-xs font-extrabold tracking-wide text-white whitespace-nowrap">
          BrandCast
        </span>
      </div>

      {/* Continuous Auto-Scrolling Track Viewport */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Soft Broadcast Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#062B55] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#062B55] to-transparent"
          aria-hidden="true"
        />

        <div className="flex w-full overflow-hidden">
          <TickerSequence />
          <TickerSequence hidden />
        </div>
      </div>
    </div>
  );
}

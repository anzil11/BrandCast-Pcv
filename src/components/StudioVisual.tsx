import { useState } from 'react';
import { STUDIO_IMAGE_URL, type VisualVariant } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import { SoundWave } from './SoundWave';
import { Camera, Clapperboard, Film, Globe, Headphones, Megaphone, Mic, Radio, Search, Sliders, Sparkles } from 'lucide-react';

interface StudioVisualProps {
  variant: VisualVariant;
  alt: string;
  imageSrc?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const PHOTO_CROPS: Partial<Record<VisualVariant, { objectPosition: string; scale: string; overlay?: string }>> = {
  'hero-full': {
    objectPosition: '50% 62%',
    scale: 'scale-100',
  },
  'crop-mic-left': {
    objectPosition: '28% 62%',
    scale: 'scale-[1.75]',
    overlay: 'bg-gradient-to-tr from-[#090B10]/55 via-transparent to-[#073B78]/25',
  },
  'crop-mic-right': {
    objectPosition: '72% 62%',
    scale: 'scale-[1.75]',
    overlay: 'bg-gradient-to-tl from-[#090B10]/55 via-transparent to-[#073B78]/25',
  },
  'crop-camera-center': {
    objectPosition: '51% 74%',
    scale: 'scale-[1.95]',
    overlay: 'bg-gradient-to-t from-[#090B10]/65 via-transparent to-[#062B55]/25',
  },
  'crop-signage': {
    objectPosition: '50% 45%',
    scale: 'scale-[1.85]',
    overlay: 'bg-gradient-to-b from-[#090B10]/30 via-transparent to-[#090B10]/60',
  },
  'crop-lighting': {
    objectPosition: '14% 48%',
    scale: 'scale-[1.8]',
    overlay: 'bg-gradient-to-tr from-[#090B10]/60 via-[#073B78]/15 to-transparent',
  },
  'crop-seating': {
    objectPosition: '50% 70%',
    scale: 'scale-[1.55]',
    overlay: 'bg-gradient-to-t from-[#090B10]/50 via-transparent to-[#090B10]/20',
  },
};

const PLATE_CONFIG: Record<
  Exclude<
    VisualVariant,
    'hero-full' | 'crop-mic-left' | 'crop-mic-right' | 'crop-camera-center' | 'crop-signage' | 'crop-lighting' | 'crop-seating'
  >,
  {
    eyebrow: string;
    heading: string;
    caption: string;
    icon: typeof Mic;
    gradient: string;
    accentLine: string;
  }
> = {
  'plate-audio': {
    eyebrow: 'Studio Audio Suite',
    heading: 'Multi-Track Vocal Capture',
    caption: 'Balanced gain staging · Clean room floor',
    icon: Headphones,
    gradient: 'from-[#090B10] via-[#062B55] to-[#073B78]',
    accentLine: 'bg-[#14569A]',
  },
  'plate-video': {
    eyebrow: 'Cinema Capture',
    heading: 'Synchronized Multi-Angle Rig',
    caption: 'Wide establishing frame · Dual speaker close-ups',
    icon: Camera,
    gradient: 'from-[#062B55] via-[#090B10] to-[#073B78]',
    accentLine: 'bg-white/40',
  },
  'plate-edit': {
    eyebrow: 'Post-Production',
    heading: 'Editorial Mixing & Mastering',
    caption: 'Dialogue cleanup · Loudness consistency',
    icon: Sliders,
    gradient: 'from-[#090B10] via-[#090B10] to-[#062B55]',
    accentLine: 'bg-[#14569A]',
  },
  'plate-acoustic': {
    eyebrow: 'Acoustic Architecture',
    heading: 'Pleated Absorption Environment',
    caption: 'Controlled reverb · Quiet recording floor',
    icon: Radio,
    gradient: 'from-[#062B55] via-[#073B78] to-[#090B10]',
    accentLine: 'bg-white/35',
  },
  'plate-brand': {
    eyebrow: 'Brand Identity',
    heading: 'Signature Set Styling',
    caption: 'Backlit logo depth · Cohesive visual world',
    icon: Sparkles,
    gradient: 'from-[#073B78] via-[#062B55] to-[#090B10]',
    accentLine: 'bg-white/40',
  },
  'plate-social': {
    eyebrow: 'Short-Form Studio',
    heading: 'Vertical Clip Repurposing',
    caption: '9:16 Reels · Shorts · LinkedIn Highlights',
    icon: Clapperboard,
    gradient: 'from-[#090B10] via-[#073B78] to-[#14569A]',
    accentLine: 'bg-white/45',
  },
  'plate-corporate': {
    eyebrow: 'Corporate Media',
    heading: 'Executive Storytelling Suite',
    caption: 'Leadership interviews · Brand films',
    icon: Film,
    gradient: 'from-[#090B10] via-[#062B55] to-[#090B10]',
    accentLine: 'bg-[#14569A]',
  },
  'plate-ads': {
    eyebrow: 'Paid Growth',
    heading: 'Digital Advertising Campaigns',
    caption: 'Google Ads · Meta Ads · Lead Generation',
    icon: Megaphone,
    gradient: 'from-[#062B55] via-[#073B78] to-[#090B10]',
    accentLine: 'bg-white/45',
  },
  'plate-web': {
    eyebrow: 'Web Engineering',
    heading: 'Websites & E-Commerce',
    caption: 'Business Sites · Landing Pages · Maintenance',
    icon: Globe,
    gradient: 'from-[#090B10] via-[#062B55] to-[#14569A]',
    accentLine: 'bg-white/40',
  },
  'plate-seo': {
    eyebrow: 'Organic Search',
    heading: 'SEO & Local Visibility',
    caption: 'On-Page · Technical · Google Business Profile',
    icon: Search,
    gradient: 'from-[#073B78] via-[#090B10] to-[#062B55]',
    accentLine: 'bg-[#14569A]',
  },
};

export function StudioVisual({
  variant,
  alt,
  imageSrc,
  className = '',
  imgClassName = '',
  priority = false,
}: StudioVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#090B10] ${className}`}>
        <img
          src={imageSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] ${imgClassName}`}
        />
      </div>
    );
  }

  const crop = PHOTO_CROPS[variant];

  if (crop && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#090B10] ${className}`}>
        <img
          src={STUDIO_IMAGE_URL}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{ objectPosition: crop.objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] ${crop.scale} ${imgClassName}`}
        />
        {crop.overlay && (
          <div className={`pointer-events-none absolute inset-0 ${crop.overlay}`} />
        )}
      </div>
    );
  }

  // Fallback for failed image or bespoke architectural visual plate
  const plateKey = (
    variant.startsWith('plate-') ? variant : 'plate-video'
  ) as keyof typeof PLATE_CONFIG;
  const plate = PLATE_CONFIG[plateKey];
  const Icon = plate.icon;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br ${plate.gradient} p-6 sm:p-8 text-white ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Subtle architectural grid lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`bc-grid-${plateKey}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#FFFFFF" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#bc-grid-${plateKey})`} />
      </svg>

      {/* Atmospheric glow orb */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#14569A]/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-sm">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <BrandLogo variant="mark-light" size="sm" className="opacity-30" />
      </div>

      {/* Center visual graphic motif */}
      <div className="relative z-10 my-6 flex items-center gap-4">
        <div className={`h-[1px] w-10 ${plate.accentLine}`} />
        <SoundWave bars={14} heightClass="h-8" colorClass="bg-white/60" />
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>

      <div className="relative z-10 space-y-1.5">
        <p className="text-xs font-medium tracking-wide text-white/65">
          {plate.eyebrow}
        </p>
        <p className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          {plate.heading}
        </p>
        <p className="text-xs text-white/65">{plate.caption}</p>
      </div>
    </div>
  );
}

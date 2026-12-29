import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initializes GSAP ScrollTrigger animations scoped to a root container.
 * Always call inside useEffect and return ctx.revert() on cleanup.
 * Never apply GSAP animations to elements also animated by Framer Motion.
 */
export function initPageScrollAnimations(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Hero entrance sequence
    const heroItems = container.querySelectorAll('.gsap-hero-item');
    if (heroItems.length > 0) {
      gsap.from(heroItems, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // 2. Standard scroll-triggered reveals
    const reveals = container.querySelectorAll<HTMLElement>('.gsap-reveal');
    reveals.forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // 3. Staggered groups
    const staggerGroups = container.querySelectorAll<HTMLElement>('.gsap-stagger-group');
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll('.gsap-stagger-item');
      if (items.length === 0) return;
      gsap.from(items, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true,
        },
      });
    });

    // 4. Image mask reveals
    const clipReveals = container.querySelectorAll<HTMLElement>('.gsap-clip-reveal');
    clipReveals.forEach((el) => {
      gsap.from(el, {
        scale: 1.06,
        opacity: 0.4,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // 5. Subtle vertical parallax
    const parallaxItems = container.querySelectorAll<HTMLElement>('.gsap-parallax');
    parallaxItems.forEach((el) => {
      const speed = Number(el.dataset.speed || 32);
      gsap.to(el, {
        y: -speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    });

    // 6. Horizontal scroll filmstrip (desktop only)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trackWrap = container.querySelector<HTMLElement>('.gsap-horizontal-section');
      const track = container.querySelector<HTMLElement>('.gsap-horizontal-track');
      if (trackWrap && track) {
        const scrollDistance = () => Math.max(0, track.scrollWidth - trackWrap.clientWidth + 48);
        if (scrollDistance() > 40) {
          gsap.to(track, {
            x: () => -scrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: trackWrap,
              start: 'top 18%',
              end: () => `+=${scrollDistance() * 1.15}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }
      }
    });
  }, container);

  return () => {
    ctx.revert();
  };
}

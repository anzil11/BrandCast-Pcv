import type { Variants } from 'framer-motion';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const SECTION_VIEWPORT = {
  once: true,
  amount: 'some' as const,
};

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

export const sectionRevealUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_EDITORIAL },
  },
};

export const sectionRevealLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.68, ease: EASE_EDITORIAL },
  },
};

export const sectionRevealRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.68, ease: EASE_EDITORIAL },
  },
};

export const sectionZoomSoft: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.72, ease: EASE_EDITORIAL },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: EASE_EDITORIAL },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const modalContentVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
  },
};

export const drawerVariants: Variants = {
  closed: {
    opacity: 0,
    x: '100%',
    transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
  },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.36, ease: EASE_EDITORIAL },
  },
};

export const drawerItemVariants: Variants = {
  closed: { opacity: 0, y: 16 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.045, duration: 0.34, ease: EASE_EDITORIAL },
  }),
};

export const cardHoverSpring = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
};

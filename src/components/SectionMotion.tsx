import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  EASE_EDITORIAL,
  SECTION_VIEWPORT,
  sectionRevealLeft,
  sectionRevealRight,
  sectionRevealUp,
  sectionZoomSoft,
  staggerContainerVariants,
  staggerItemVariants,
} from '../animations/motionVariants';

type RevealDirection = 'up' | 'left' | 'right' | 'zoom';

interface MotionRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}

const DIRECTION_MAP = {
  up: sectionRevealUp,
  left: sectionRevealLeft,
  right: sectionRevealRight,
  zoom: sectionZoomSoft,
};

/**
 * Reusable section-wise Framer Motion entrance wrapper using whileInView.
 * Never combine with GSAP reveal classes on the same element.
 */
export function MotionReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: MotionRevealProps) {
  return (
    <motion.div
      variants={DIRECTION_MAP[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={SECTION_VIEWPORT}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerGroupProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates staggered child card/item entrances when a section enters view.
 */
export function MotionStaggerGroup({ children, className = '' }: MotionStaggerGroupProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={SECTION_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MotionStaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

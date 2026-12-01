import type { Variants, Transition } from 'framer-motion';

export const pageFlipTransition: Transition = {
  duration: 0.6,
  ease: [0.4, 0.0, 0.2, 1],
};

export const springBounce: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

export const gentleSpring: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 14,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: gentleSpring },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: gentleSpring },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const bookOpenVariants: Variants = {
  closed: { rotateY: 0, originX: 0 },
  open: {
    rotateY: -170,
    originX: 0,
    transition: { duration: 0.8, ease: [0.4, 0.0, 0.2, 1] },
  },
};

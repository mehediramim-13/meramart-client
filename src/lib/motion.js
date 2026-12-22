export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.4, 0, 0.2, 1];

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.9,
};

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 280,
  damping: 28,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
};

export const fadeRise = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const scaleFade = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.26, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.18, ease: EASE_IN_OUT },
  },
};

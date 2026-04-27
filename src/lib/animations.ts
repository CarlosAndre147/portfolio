import type { Variants } from "framer-motion";
export const defaultViewport = { once: true, amount: 0.2 } as const;
export function getDuration(reduceMotion: boolean | null, isMobile: boolean): number {
  if (reduceMotion) return 0;
  return isMobile ? 0.4 : 0.6;
}
export function createFadeUp(duration: number, delay = 0): Variants {
  if (duration === 0) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay } },
    };
  }
  return {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: "easeOut" },
    },
  };
}
export function createFadeLeft(duration: number, delay = 0): Variants {
  if (duration === 0) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay } },
    };
  }
  return {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration, delay, ease: "easeOut" },
    },
  };
}
export function createFadeRight(duration: number, delay = 0): Variants {
  if (duration === 0) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay } },
    };
  }
  return {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration, delay, ease: "easeOut" },
    },
  };
}
export function createFadeIn(duration: number, delay = 0): Variants {
  if (duration === 0) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay } },
    };
  }
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration, delay, ease: "easeOut" },
    },
  };
}
export function createScaleIn(duration: number, delay = 0): Variants {
  if (duration === 0) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay } },
    };
  }
  return {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration, delay, ease: "easeOut" },
    },
  };
}
export function createStaggerContainer(staggerChildren: number): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerChildren,
      },
    },
  };
}
/** Base variants (desktop 0.6s) — prefer create* with duration in components */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
export const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } },
};

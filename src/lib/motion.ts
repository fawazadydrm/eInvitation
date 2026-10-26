import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion variants.
 *
 * `fadeUp` / `staggerContainer` are used with `whileInView` so sections reveal
 * themselves as the guest scrolls. The custom cubic-bezier gives the motion a
 * soft, editorial ease rather than the default spring.
 */
export const easeOutSoft = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutSoft },
  },
};

/** Parent that reveals its `fadeUp` children one after another. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

/** Standard `viewport` prop so animations fire once, slightly before entry. */
export const viewportOnce = { once: true, amount: 0.25 } as const;

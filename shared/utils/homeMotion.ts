import type { Transition, Variants } from "framer-motion";

/** Shared cubic-bezier easing used across all homepage sections. */
export const HOME_EASE = [0.22, 1, 0.36, 1] as const;

/** Default scroll viewport configuration for one-time section reveals. */
export const HOME_VIEWPORT = {
  once: true,
  margin: "-60px",
} as const;

/** Standard transition for section headers and content blocks. */
export const HOME_TRANSITION: Transition = {
  duration: 0.5,
  ease: HOME_EASE,
};

/** Build a staggered fade-up transition for indexed cards or list items. */
export function homeStaggerTransition(index: number, step = 0.07): Transition {
  return {
    duration: 0.45,
    delay: index * step,
    ease: HOME_EASE,
  };
}

/** Gentle fade-up variants for section headers and blocks. */
export const homeFadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: HOME_TRANSITION },
};

/** Subtle card hover lift and tap feedback props. */
export const homeCardHoverProps = {
  whileHover: { y: -4 },
  transition: { duration: 0.25, ease: HOME_EASE },
} as const;

/**
 * Shared Framer Motion animation variants + hooks.
 * Centralised here so every component uses the same
 * easing curves, durations, and stagger logic.
 */

/* ── Easings ──────────────────────────────────────────────── */
export const EASE_OUT_EXPO  = [0.16, 1, 0.3, 1];      // dramatic deceleration
export const EASE_OUT_BACK  = [0.34, 1.56, 0.64, 1];  // slight overshoot (bounce)
export const EASE_IN_OUT    = [0.76, 0, 0.24, 1];

/* ── Reusable variants ────────────────────────────────────── */

/** Fades up from 24px below; the workhorse for almost everything. */
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.65, ease: EASE_OUT_EXPO } },
};

/** Fades in without movement — for background layers. */
export const fadeIn = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

/** Slides in from the left. */
export const slideLeft = {
  hidden: { opacity: 0, x: -48 },
  show:   { opacity: 1, x: 0,   transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};

/** Slides in from the right. */
export const slideRight = {
  hidden: { opacity: 0, x: 48 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};

/** Scales up with a slight bounce — great for cards and badges. */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.82 },
  show:   { opacity: 1, scale: 1,    transition: { duration: 0.55, ease: EASE_OUT_BACK } },
};

/** Container that staggers its children. */
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {},
  show:   { transition: { staggerChildren, delayChildren } },
});

/** Slightly faster stagger for hero floaters. */
export const floaterContainer = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
};

export const floaterItem = {
  hidden: { opacity: 0, scale: 0.5, rotate: -15 },
  show:   { opacity: 1, scale: 1,   rotate: 0,   transition: { duration: 0.5, ease: EASE_OUT_BACK } },
};

/** Shared viewport trigger config — fires once, 15% from edge. */
export const VIEWPORT = { once: true, margin: '-80px' };

import type { Transition, Variants } from 'framer-motion'

/** Quiet, confident deceleration shared by every entrance. */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Slightly slower curve for the hero. */
export const easeHero: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const defaultTransition: Transition = { duration: 0.9, ease: easeOut }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: defaultTransition },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1, ease: easeOut } },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

/** Viewport defaults: animate once, once a fifth of the block is in view. */
export const viewportOnce = { once: true, amount: 0.2 } as const

/** Line that draws itself from the left when it enters view. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.2, ease: easeOut },
  },
}

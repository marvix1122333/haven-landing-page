import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeOut, viewportOnce } from '../../lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'section' | 'article' | 'figure' | 'li'
  /** How much of the element must be visible before it animates in. */
  amount?: number
}

/** Fades and lifts its children once, when they first enter the viewport. */
export function Reveal({ children, className, delay = 0, y = 26, as = 'div', amount = 0.2 }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, amount }}
      transition={{ duration: 0.9, ease: easeOut, delay }}
    >
      {children}
    </Tag>
  )
}

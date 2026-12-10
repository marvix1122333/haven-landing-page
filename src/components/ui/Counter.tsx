import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { easeOut } from '../../lib/motion'

type CounterProps = {
  value: number
  decimals?: number
  suffix?: string
  className?: string
}

/** Counts up to `value` the first time it scrolls into view. */
export function Counter({ value, decimals = 0, suffix = '', className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(() => (reduce ? value : 0).toFixed(decimals))

  useEffect(() => {
    if (reduce || !inView) return

    const controls = animate(0, value, {
      duration: 1.7,
      ease: easeOut,
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    })

    return () => controls.stop()
  }, [inView, value, decimals, reduce])

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}

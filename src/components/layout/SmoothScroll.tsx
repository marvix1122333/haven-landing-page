import type { LenisOptions } from 'lenis'
import { Lenis } from 'lenis/react'
import type { ReactNode } from 'react'

const options: LenisOptions = {
  autoRaf: true,
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  anchors: true,
}

/** Installs Lenis on the document root and exposes it through `useLenis()`. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <Lenis root options={options}>
      {children}
    </Lenis>
  )
}

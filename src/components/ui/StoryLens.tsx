import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Photo } from './Photo'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

type StoryLensProps = {
  name: string
  alt: string
  className?: string
  zoom?: number
}

/**
 * A magnifying lens over the terrace photograph.
 *
 * The circle is not a second image: it renders the same photograph enlarged
 * around the point under the lens, so moving the lens explores the room at
 * full resolution. Pointer, touch and arrow keys all move the view.
 */
export function StoryLens({ name, alt, className = '', zoom = 2.15 }: StoryLensProps) {
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [point, setPoint] = useState({ x: 0.61, y: 0.56 })

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const measure = () => {
      const rect = node.getBoundingClientRect()
      setSize({ width: rect.width, height: rect.height })
    }
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const lens = clamp(size.width * 0.31, 112, 268)

  const moveTo = useCallback(
    (clientX: number, clientY: number) => {
      const node = ref.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      setPoint({
        x: clamp((clientX - rect.left) / rect.width, 0.1, 0.9),
        y: clamp((clientY - rect.top) / rect.height, 0.12, 0.88),
      })
    },
    [],
  )

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    moveTo(event.clientX, event.clientY)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' && !dragging.current) return
    moveTo(event.clientX, event.clientY)
  }

  const endDrag = () => {
    dragging.current = false
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.08 : 0.04
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    setPoint((current) => ({
      x: clamp(current.x + move[0], 0.1, 0.9),
      y: clamp(current.y + move[1], 0.12, 0.88),
    }))
  }

  const cx = clamp(point.x * size.width, lens / 2, Math.max(lens / 2, size.width - lens / 2))
  const cy = clamp(point.y * size.height, lens / 2, Math.max(lens / 2, size.height - lens / 2))

  return (
    <div
      ref={ref}
      className={`group/lens touch-pan-y cursor-crosshair select-none focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="group"
      aria-label={`${alt}. Explore the room with the magnifying lens: drag, or use the arrow keys.`}
    >
      <Photo
        name={name}
        alt={alt}
        sizes="(min-width: 1024px) 56vw, 100vw"
        className="h-full w-full object-cover"
      />

      {size.width > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden rounded-full border-[3px] border-cream/90 shadow-[0_30px_70px_-30px_rgba(4,10,17,0.8)] ring-1 ring-gold/60"
          style={{
            width: lens,
            height: lens,
            left: cx - lens / 2,
            top: cy - lens / 2,
          }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{
              width: size.width,
              height: size.height,
              transform: `translate(${lens / 2 - cx * zoom}px, ${
                lens / 2 - cy * zoom
              }px) scale(${zoom})`,
            }}
          >
            <Photo
              name={name}
              alt=""
              sizes="(min-width: 1024px) 140vw, 220vw"
              className="h-full w-full object-cover"
            />
          </div>

          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_55%,rgba(3,8,13,0.28)_100%)]" />
          <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ring-2 ring-cream/70" />
        </div>
      ) : null}

      <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 border border-white/15 bg-navy-deep/55 px-3 py-2 text-[0.52rem] font-medium uppercase tracking-[0.18em] text-cream/85 backdrop-blur-sm sm:bottom-6 sm:left-6">
        <svg viewBox="0 0 24 24" fill="none" className="size-3.5 text-gold" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 7.6v5.8M7.6 10.5h5.8" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        Move to explore
      </div>
    </div>
  )
}

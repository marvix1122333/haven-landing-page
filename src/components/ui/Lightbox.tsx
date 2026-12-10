import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { GalleryItem } from '../../data/site'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons'
import { Photo } from './Photo'

type LightboxProps = {
  items: readonly GalleryItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

/** Fullscreen gallery viewer with keyboard and focus handling. */
export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return

    returnFocus.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.documentElement.style.overflow = previousOverflow
      returnFocus.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(((index ?? 0) + 1) % items.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(((index ?? 0) - 1 + items.length) % items.length)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onClose, onNavigate])

  if (!open) return null
  const item = items[index]
  if (!item) return null

  const go = (direction: -1 | 1) => onNavigate((index + direction + items.length) % items.length)

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery — ${item.caption}`}
      className="fixed inset-0 z-[90] flex flex-col bg-navy-deep/97 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <p className="text-[0.62rem] uppercase tracking-[0.24em] text-cream/50">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex size-11 items-center justify-center border border-line-navy text-cream/70 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous image"
          className="absolute left-2 z-10 flex size-11 items-center justify-center border border-line-navy bg-navy-deep/60 text-cream/70 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-5"
        >
          <ChevronLeftIcon className="size-5" />
        </button>

        <Photo
          key={item.image}
          name={item.image}
          alt={item.caption}
          sizes="92vw"
          className="max-h-full max-w-full object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
        />

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next image"
          className="absolute right-2 z-10 flex size-11 items-center justify-center border border-line-navy bg-navy-deep/60 text-cream/70 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-5"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      <p className="pb-7 pt-3 text-center font-display text-lg italic text-cream/80">{item.caption}</p>
    </motion.div>
  )
}

import { useCallback, useState } from 'react'
import type { GalleryItem } from '../data/site'
import { gallery } from '../data/site'
import { ArrowRightIcon } from '../components/ui/icons'
import { Lightbox } from '../components/ui/Lightbox'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const desktopColumns: { index: number; aspect: string }[][] = [
  [
    { index: 0, aspect: 'aspect-[9/16]' },
    { index: 1, aspect: 'aspect-[4/3]' },
  ],
  [
    { index: 2, aspect: 'aspect-[4/3]' },
    { index: 3, aspect: 'aspect-[9/16]' },
  ],
  [
    { index: 4, aspect: 'aspect-[3/4]' },
    { index: 5, aspect: 'aspect-[5/7]' },
  ],
]

const mobileAspects = [
  'aspect-[9/16]',
  'aspect-[4/3]',
  'aspect-[4/3]',
  'aspect-[9/16]',
  'aspect-[3/4]',
  'aspect-[4/3]',
]

function GalleryTile({
  item,
  index,
  aspect,
  onOpen,
  sizes,
}: {
  item: GalleryItem
  index: number
  aspect: string
  onOpen: (index: number) => void
  sizes: string
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photograph: ${item.caption}`}
      className="group relative block w-full overflow-hidden rounded-[1.4rem] bg-cream-deep text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <Photo
        name={item.image}
        alt={item.caption}
        sizes={sizes}
        className={`${aspect} w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.045]`}
      />
      <span className="absolute inset-0 bg-navy-deep/0 transition-colors duration-500 group-hover:bg-navy-deep/15" />

      {/* Caption is a hover label, never a permanent overlay. */}
      <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center bg-[#2a241a]/75 px-3 py-2 text-center font-display text-[0.8rem] italic text-cream/95 opacity-0 backdrop-blur-sm transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-2.5 sm:text-[0.95rem]">
        {item.caption}
      </span>
    </button>
  )
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const close = useCallback(() => setActive(null), [])
  const navigate = useCallback((index: number) => setActive(index), [])

  return (
    <section id="gallery" className="bg-cream py-(--space-section) text-ink">
      <div className="container-site">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <Reveal>
            <h2 className="text-display text-ink">
              <span className="block">Life at</span>
              <span className="block italic text-gold">Haven</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="pb-1">
            <button
              type="button"
              onClick={() => setActive(0)}
              className="group inline-flex items-center gap-3 border-b border-line pb-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink-muted transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Full gallery
              <ArrowRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        {/* Mobile: two independent columns so the collage stays tight. */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
          {[
            [0, 2, 4],
            [1, 3, 5],
          ].map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-3">
              {column.map((index) => (
                <Reveal key={gallery[index].image} delay={(index % 2) * 0.06}>
                  <GalleryTile
                    item={gallery[index]}
                    index={index}
                    aspect={mobileAspects[index]}
                    onOpen={setActive}
                    sizes="50vw"
                  />
                </Reveal>
              ))}
            </div>
          ))}
        </div>

        {/* Desktop: three staggered columns. */}
        <div className="mt-14 hidden gap-4 md:grid md:grid-cols-3">
          {desktopColumns.map((column, columnIndex) => (
            <Reveal key={columnIndex} delay={columnIndex * 0.08} className="flex flex-col gap-4">
              {column.map(({ index, aspect }) => (
                <GalleryTile
                  key={gallery[index].image}
                  item={gallery[index]}
                  index={index}
                  aspect={aspect}
                  onOpen={setActive}
                  sizes="31vw"
                />
              ))}
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox items={gallery} index={active} onClose={close} onNavigate={navigate} />
    </section>
  )
}

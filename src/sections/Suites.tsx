import { useEffect, useRef, useState } from 'react'
import { suites } from '../data/site'
import { ArrowRightIcon } from '../components/ui/icons'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

function selectSuite(slug: string) {
  window.dispatchEvent(new CustomEvent('haven:suite', { detail: slug }))
}

export function Suites() {
  const railRef = useRef<HTMLUListElement>(null)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const onScroll = () => setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 12)
    onScroll()
    rail.addEventListener('scroll', onScroll, { passive: true })
    return () => rail.removeEventListener('scroll', onScroll)
  }, [])

  const browseAll = () => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollTo({ left: atEnd ? 0 : rail.scrollWidth, behavior: 'smooth' })
  }

  return (
    <section id="suites" className="overflow-hidden bg-cream py-(--space-section) text-ink">
      <div className="container-site flex flex-col items-start gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:pb-16">
        <Reveal>
          <p className="eyebrow mb-6">
            Suites &amp; residences
            <span className="rule-gold w-10" />
          </p>
          <h2 className="text-display text-ink">
            <span className="block">Our</span>
            <span className="block italic text-gold">Suites</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="pb-1">
          <button
            type="button"
            onClick={browseAll}
            className="group inline-flex items-center gap-3 border-b border-line pb-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink-muted transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {atEnd ? 'Back to start' : 'View all suites'}
            <ArrowRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>

      <div className="container-site">
        <ul
          ref={railRef}
          tabIndex={0}
          aria-label="Our suites — scroll horizontally to browse"
          className="-mr-[var(--container-gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3 pr-[var(--container-gutter)] [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:bleed-right lg:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {suites.map((suite, index) => (
            <Reveal
              as="li"
              key={suite.slug}
              delay={index * 0.06}
              className="group relative w-[min(78vw,21rem)] shrink-0 snap-start"
            >
              <div className="relative overflow-hidden bg-cream-deep">
                <Photo
                  name={suite.image}
                  alt={`${suite.name} — ${suite.category}`}
                  sizes="(min-width: 1024px) 21rem, 78vw"
                  className="aspect-square w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.045] group-focus-within:scale-[1.045]"
                />

                {/* Colour wash slides up from the bottom on hover. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-full bg-[linear-gradient(180deg,transparent_0%,rgba(212,178,82,0.16)_46%,rgba(212,178,82,0.42)_74%,rgba(9,20,32,0.82)_100%)] transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-4 items-center justify-between gap-4 px-5 pb-5 text-cream opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <span className="text-[0.55rem] font-medium uppercase tracking-[0.2em]">
                    Reserve this suite
                  </span>
                  <ArrowRightIcon className="size-3.5 text-gold" />
                </span>
              </div>

              <div className="pt-6">
                <p className="text-[0.56rem] uppercase tracking-[0.2em] text-gold">
                  {suite.category}
                </p>
                <h3 className="mt-2.5 font-display text-[1.7rem] leading-tight text-ink transition-colors duration-300 group-hover:text-gold">
                  <a
                    href="#reserve"
                    onClick={() => selectSuite(suite.slug)}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                  >
                    {suite.name}
                  </a>
                </h3>
                <p className="mt-2.5 max-w-[38ch] text-[0.83rem] leading-[1.65] text-ink-soft">
                  {suite.description}
                </p>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
                  <p className="font-display text-[1.45rem] leading-none text-gold">
                    <span className="mr-1 text-[0.72em] tracking-[0.04em]">CHF</span>
                    {suite.price}
                    <span className="ml-2 font-body text-[0.55rem] uppercase tracking-[0.16em] text-ink-muted">
                      / {suite.unit}
                    </span>
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {suite.features.map((feature) => (
                      <li
                        key={feature}
                        className="border border-line px-2 py-1 text-[0.5rem] uppercase tracking-[0.14em] text-ink-muted"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { nav, site, suites } from '../../data/site'
import { buttonClass } from '../ui/buttonStyles'
import { ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon } from '../ui/icons'
import { Wordmark } from '../ui/Wordmark'

/** Fixed header: transparent over the hero, solid navy once the page moves. */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      )

    focusables()[0]?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = previousOverflow
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    window.setTimeout(() => triggerRef.current?.focus(), 0)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-line-navy bg-navy-deep/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
      <div className="container-site flex h-(--header-height) items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="HAVEN — back to top"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) =>
            item.label === 'Rooms' ? (
              <div key={item.href} className="group relative">
                <a
                  href={item.href}
                  className="flex items-center gap-1.5 py-2 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-cream/75 transition-colors hover:text-gold focus-visible:text-gold focus-visible:outline-none"
                >
                  {item.label}
                  <ChevronDownIcon className="size-3 transition-transform duration-300 group-hover:rotate-180" />
                </a>
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="border border-line-navy bg-navy-deep/97 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md">
                    {suites.map((suite) => (
                      <a
                        key={suite.slug}
                        href="#suites"
                        className="flex items-baseline justify-between gap-4 px-3 py-2.5 text-cream/70 transition-colors hover:bg-white/[0.04] hover:text-gold focus-visible:bg-white/[0.04] focus-visible:text-gold focus-visible:outline-none"
                      >
                        <span className="font-display text-[1.05rem] leading-tight">{suite.name}</span>
                        <span className="text-[0.58rem] uppercase tracking-[0.18em] text-cream/35">
                          {suite.features[0]}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-cream/75 transition-colors hover:text-gold focus-visible:text-gold focus-visible:outline-none"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <a href="#reserve" className={buttonClass('outline')}>
              Get started
            </a>
          </div>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="flex size-11 items-center justify-center border border-line-navy text-cream/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={drawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-navy-deep/90 backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-8%,rgba(212,178,82,0.12),transparent_62%)]"
            />
            <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="container-site relative flex h-(--header-height) shrink-0 items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex size-11 items-center justify-center border border-line-navy text-cream/80 transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="container-site relative flex flex-1 flex-col justify-center gap-1 pb-10"
            >
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-baseline justify-between border-b border-line-navy py-5 focus-visible:text-gold focus-visible:outline-none"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index + 0.1, duration: 0.5 }}
                >
                  <span className="font-display text-4xl text-cream group-hover:text-gold">
                    {item.label}
                  </span>
                  <span className="text-[0.6rem] uppercase tracking-[0.24em] text-cream/30">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}

              <div className="mt-10 flex flex-col gap-6">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 text-sm tracking-wide text-cream/70 transition-colors hover:text-gold"
                >
                  <PhoneIcon className="size-4 text-gold" />
                  {site.phone}
                </a>
                <a href="#reserve" onClick={closeMenu} className={buttonClass('gold', 'w-full')}>
                  Reserve your stay
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

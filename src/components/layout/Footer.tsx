import { nav, site } from '../../data/site'
import { ArrowRightIcon } from '../ui/icons'
import { Wordmark } from '../ui/Wordmark'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line-navy bg-navy-deep text-cream">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10">
          <div>
            <a
              href="#top"
              aria-label="HAVEN — back to top"
              className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Wordmark size="md" />
            </a>
            <p className="mt-6 max-w-[26ch] font-display text-xl italic leading-snug text-cream/55">
              A lakeside alpine retreat. Quietly, since 1939.
            </p>
          </div>

          <div className="text-sm leading-relaxed text-cream/60">
            <p className="mb-3 text-[0.6rem] uppercase tracking-[0.24em] text-gold">Find us</p>
            <p className="max-w-[30ch]">
              Route de Lavaux 12
              <br />
              1096 Cully, Switzerland
            </p>
            <p className="mt-4">{site.coordinates}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="mb-3 text-[0.6rem] uppercase tracking-[0.24em] text-gold">Explore</p>
              <ul className="space-y-2.5 text-cream/60">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition-colors hover:text-gold">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#reserve" className="transition-colors hover:text-gold">
                    Reserve
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-[0.6rem] uppercase tracking-[0.24em] text-gold">Contact</p>
              <ul className="space-y-2.5 text-cream/60">
                <li>
                  <a href={site.phoneHref} className="transition-colors hover:text-gold">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">
                    Reservations
                  </a>
                </li>
                <li>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                  >
                    Directions
                    <ArrowRightIcon className="size-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-navy pt-6 text-[0.62rem] uppercase tracking-[0.18em] text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} HAVEN. All rights reserved.</p>
          <p className="hidden sm:block">Cully · Lavaux · Switzerland</p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-gold">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-gold">
              Terms
            </a>
            <a href="#top" className="transition-colors hover:text-gold">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

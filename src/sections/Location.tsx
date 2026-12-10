import { journey, site } from '../data/site'
import { ActionLink } from '../components/ui/Button'
import { LakeMap } from '../components/ui/LakeMap'
import { Reveal } from '../components/ui/Reveal'

export function Location() {
  return (
    <section id="location" className="relative overflow-hidden bg-navy text-cream">
      <div className="container-site grid items-stretch lg:grid-cols-[0.92fr_1.08fr]">
        <div className="py-(--space-section) lg:pr-16">
          <Reveal>
            <p className="eyebrow">Find us</p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="mt-7 text-display">
              <span className="block">Lake Geneva,</span>
              <span className="block italic text-gold">Switzerland</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[42ch] text-[0.94rem] leading-[1.8] text-cream/65">
              Perched on the northern shore of Lake Geneva, HAVEN is 45 minutes from Geneva
              International Airport and within reach of Lausanne, Montreux, and the finest Swiss ski
              resorts.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-9 space-y-3.5">
              {journey.map((line) => (
                <li
                  key={line}
                  className="relative pl-5 text-[0.6rem] uppercase tracking-[0.17em] text-cream/55 before:absolute before:left-0 before:top-[0.42em] before:size-1 before:bg-gold/80"
                >
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <ActionLink
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-10 w-full"
            >
              Get directions
            </ActionLink>
          </Reveal>
        </div>

        <div className="relative aspect-[10/9] lg:aspect-auto lg:min-h-[36rem] lg:bleed-right">
          <LakeMap className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-navy to-transparent lg:block" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-navy/80 to-transparent lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/80 to-transparent lg:hidden" />
        </div>
      </div>
    </section>
  )
}

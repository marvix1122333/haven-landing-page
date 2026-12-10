import type { Accent } from '../data/site'
import { ratings, testimonials } from '../data/site'
import { Counter } from '../components/ui/Counter'
import { QuoteIcon, StarSolidIcon } from '../components/ui/icons'
import { Reveal } from '../components/ui/Reveal'

const accentClasses: Record<Accent, string> = {
  plum: 'border-[#8a6294]/40 bg-[#8a6294]/15 text-[#e2cdea]',
  gold: 'border-gold/40 bg-gold/10 text-gold',
  teal: 'border-[#3c8a92]/45 bg-[#3c8a92]/18 text-[#b4e0e4]',
  clay: 'border-[#b06a58]/45 bg-[#b06a58]/18 text-[#f0bdb0]',
}

function initials(name: string) {
  return name
    .replace('&', '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export function Voices() {
  return (
    <section id="voices" className="relative overflow-hidden bg-navy py-(--space-section) text-cream">
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="container-site relative">
        <Reveal>
          <p className="eyebrow w-full justify-center">Guest voices</p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="figure"
              key={testimonial.name}
              delay={index * 0.07}
              className="relative overflow-hidden rounded-xl border border-line-navy bg-white/[0.025] p-6"
            >
              <QuoteIcon
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-8 size-24 text-white/[0.035]"
              />
              <span
                className={`inline-flex border px-2.5 py-1 text-[0.5rem] font-medium uppercase tracking-[0.16em] ${accentClasses[testimonial.accent]}`}
              >
                {testimonial.tag}
              </span>
              <blockquote className="relative mt-6 font-display text-[1.04rem] italic leading-[1.62] text-cream/78">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-navy-soft to-navy-deep font-display text-[0.78rem] tracking-wide text-gold/90"
                >
                  {initials(testimonial.name)}
                </span>
                <span>
                  <span className="block text-[0.78rem] text-cream/85">{testimonial.name}</span>
                  <span className="mt-0.5 block text-[0.58rem] uppercase tracking-[0.14em] text-cream/40">
                    {testimonial.location}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid grid-cols-2 gap-y-10 border-t border-line-navy pt-10 md:grid-cols-4 md:divide-x md:divide-line-navy/60">
            {ratings.map((rating) => (
              <li key={rating.label} className="flex flex-col items-center px-4">
                <div className="flex gap-1 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, star) => (
                    <StarSolidIcon key={star} className="size-2.5" />
                  ))}
                </div>
                <p className="mt-3 font-display text-[2.5rem] leading-none text-cream">
                  <Counter
                    value={rating.score}
                    decimals={rating.decimals}
                    suffix={'suffix' in rating ? rating.suffix : ''}
                  />
                </p>
                <p className="mt-2 text-[0.58rem] uppercase tracking-[0.19em] text-cream/45">
                  {rating.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

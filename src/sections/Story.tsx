import { stats } from '../data/site'
import { Counter } from '../components/ui/Counter'
import { Reveal } from '../components/ui/Reveal'
import { StoryLens } from '../components/ui/StoryLens'

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream text-ink">
      <div className="container-site grid items-stretch lg:grid-cols-[1fr_1.06fr]">
        <div className="order-2 flex flex-col justify-center py-16 lg:order-1 lg:py-(--space-section) lg:pr-[clamp(2rem,5vw,5rem)]">
          <Reveal>
            <p className="eyebrow">
              Our story
              <span className="rule-gold w-10" />
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="mt-7 text-display text-ink">
              <span className="block">A Century of</span>
              <span className="block italic text-gold">Exceptional</span>
              <span className="block">Hospitality</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-9 max-w-[46ch] text-[0.95rem] leading-[1.85] text-ink-soft">
              Since 1939, HAVEN has welcomed royalty, artists, and visionaries seeking refuge from
              the ordinary. Our walls hold a hundred years of whispered conversations, celebrated
              milestones, and quiet mornings overlooking the lake.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-11 h-px w-full bg-line" />
          </Reveal>

          <dl className="mt-8 grid grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={0.24 + index * 0.08}>
                <div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-[2.15rem] leading-none text-ink">
                      <Counter value={stat.value} />
                    </span>
                    <span className="mt-2.5 block text-[0.56rem] uppercase tracking-[0.19em] text-ink-muted">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal
          delay={0.1}
          className="relative order-1 aspect-[4/5] sm:aspect-[5/4] lg:order-2 lg:aspect-auto lg:min-h-[38rem] lg:bleed-right"
        >
          <StoryLens
            name="story-terrace"
            alt="The terrace at dusk, with a fire pit and long dining table overlooking the forest"
            className="absolute inset-0 h-full w-full"
          />

          <p className="pointer-events-none absolute bottom-6 right-6 z-10 hidden max-w-[15ch] text-right text-[0.58rem] uppercase tracking-[0.24em] text-cream/65 lg:block">
            Lavaux · Since 1939
          </p>
        </Reveal>
      </div>
    </section>
  )
}

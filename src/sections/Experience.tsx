import { experienceIntro, experiences } from '../data/site'
import { ActionLink } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

export function Experience() {
  return (
    <section id="experience" className="bg-cream pb-(--space-section) text-ink">
      <div className="container-site">
        <div className="grid gap-8 pb-12 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16 lg:pb-16">
          <Reveal>
            <p className="eyebrow">
              {experienceIntro.eyebrow}
              <span className="rule-gold w-10" />
            </p>
            <h2 className="mt-7 text-display text-ink">
              <span className="block">{experienceIntro.title[0]}</span>
              <span className="block italic text-gold">{experienceIntro.title[1]}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="max-w-[46ch] lg:justify-self-end">
            <p className="text-[0.94rem] leading-[1.85] text-ink-soft">
              {experienceIntro.description}
            </p>
            <ActionLink href="#reserve" variant="quiet" className="mt-6" arrow>
              Plan your stay
            </ActionLink>
          </Reveal>
        </div>

        <ul className="grid gap-2 md:grid-cols-2">
          {experiences.map((experience, index) => (
            <Reveal
              as="li"
              key={experience.title}
              delay={(index % 2) * 0.08}
              className="group relative isolate overflow-hidden"
            >
              <Photo
                name={experience.image}
                alt={experience.title}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05] md:aspect-[6/5]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,21,0.08)_0%,rgba(5,13,21,0.02)_38%,rgba(5,13,21,0.52)_70%,rgba(5,13,21,0.94)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,178,82,0.14),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

              <span
                aria-hidden="true"
                className="absolute right-6 top-6 size-5 border-r border-t border-cream/25 transition-colors duration-500 group-hover:border-gold/70 lg:right-8 lg:top-8 lg:size-6"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                <p className="eyebrow">{experience.tag}</p>
                <h3 className="mt-3 text-title text-cream">{experience.title}</h3>
                <p className="mt-3 max-w-[46ch] text-[0.84rem] leading-[1.7] text-cream/68">
                  {experience.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

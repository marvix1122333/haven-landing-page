import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { amenities, credentials } from '../data/site'
import { easeHero } from '../lib/motion'
import { ActionLink } from '../components/ui/Button'
import { Icon } from '../components/ui/icons'
import { Photo } from '../components/ui/Photo'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.05, ease: easeHero } },
}

function CredentialChip({
  icon,
  label,
  accent,
  delay,
  className = '',
}: {
  icon: (typeof credentials)[number]['icon']
  label: string
  accent?: boolean
  delay: string
  className?: string
}) {
  return (
    <span
      className={`haven-chip-float inline-flex items-center gap-2.5 border border-white/15 bg-[#08131d]/60 px-4 py-2.5 text-[0.56rem] font-medium uppercase tracking-[0.2em] text-cream/80 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md ${className}`}
      style={{ animationDelay: delay }}
    >
      <Icon name={icon} className={`size-4 shrink-0 ${accent ? 'text-[#84c48f]' : 'text-gold'}`} />
      {label}
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      aria-label="HAVEN — Where serenity awaits"
      className="relative isolate overflow-hidden bg-navy-deep text-cream"
    >
      {/* Backdrop: still photograph, animated like a slow film loop. */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduce ? undefined : { y: backdropY }}
        aria-hidden="true"
      >
        <Photo
          name="hero-lake-geneva"
          alt=""
          priority
          sizes="100vw"
          className="haven-drift h-full w-full object-cover object-[58%_center] contrast-[1.05] saturate-[1.08] lg:object-center"
        />

        {/* Window lights dimming in sequence and their reflections on the lake.
            They share the image's drift so the masks stay locked to the facade. */}
        <div className="haven-drift absolute inset-0">
          <div
            aria-hidden="true"
            className="haven-window-layer haven-lights-a absolute inset-0 bg-[#02060b]"
            style={{ maskImage: "url('/brand/windows-0.webp')" }}
          />
          <div
            aria-hidden="true"
            className="haven-window-layer haven-lights-b absolute inset-0 bg-[#02060b]"
            style={{ maskImage: "url('/brand/windows-1.webp')" }}
          />
          <div
            aria-hidden="true"
            className="haven-window-layer haven-lights-c absolute inset-0 bg-[#02060b]"
            style={{ maskImage: "url('/brand/windows-2.webp')" }}
          />
          <div
            aria-hidden="true"
            className="haven-window-layer haven-reflection-layer haven-lights-a absolute inset-0 bg-[#01050a]"
            style={{ maskImage: "url('/brand/reflection-0.webp')" }}
          />
          <div
            aria-hidden="true"
            className="haven-window-layer haven-reflection-layer haven-lights-b absolute inset-0 bg-[#01050a]"
            style={{ maskImage: "url('/brand/reflection-1.webp')" }}
          />
          <div
            aria-hidden="true"
            className="haven-window-layer haven-reflection-layer haven-lights-c absolute inset-0 bg-[#01050a]"
            style={{ maskImage: "url('/brand/reflection-2.webp')" }}
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,17,0.72)_0%,rgba(4,10,17,0.4)_38%,rgba(4,10,17,0.06)_70%,rgba(4,10,17,0.3)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,17,0.52)_0%,rgba(4,10,17,0.1)_30%,rgba(4,10,17,0.06)_58%,rgba(4,10,17,0.74)_100%)]" />

        {/* A wide cloud shadow travelling across the mountains. */}
        <div className="haven-shadow absolute -inset-x-1/4 top-[-10%] h-[78%] bg-[radial-gradient(ellipse_at_50%_45%,rgba(2,6,11,0.7),rgba(2,6,11,0.24)_46%,transparent_68%)] blur-xl" />
        {/* Light rolling over the water. */}
        <div className="haven-shimmer absolute inset-x-0 bottom-0 h-[46%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,231,190,0.22),transparent_62%)] opacity-40 mix-blend-soft-light" />
        {/* Warm window glow drifting over the hotel. */}
        <div className="haven-glow absolute left-[44%] top-[38%] h-[34%] w-[38%] rounded-full bg-[radial-gradient(circle,rgba(255,201,116,0.32),transparent_66%)] blur-2xl mix-blend-screen" />
        <div className="film-grain absolute inset-0" />
      </motion.div>

      <div className="flex min-h-svh flex-col">
        <motion.div
          className="container-site flex flex-1 flex-col justify-center pb-14 pt-[calc(var(--header-height)+3.5rem)] lg:pb-12 lg:pt-[calc(var(--header-height)+2.75rem)]"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            initial={reduce ? false : 'hidden'}
            animate="visible"
            variants={container}
            className="relative"
          >
            <motion.p variants={item} className="eyebrow">
              Est 1939 · Lake Geneva, Switzerland
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-7 max-w-[15ch] font-display text-hero font-light uppercase tracking-[0.012em] text-cream"
            >
              <span className="block">Where</span>
              <span className="block normal-case italic text-gold">Serenity</span>
              <span className="block">Awaits</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-[30ch] text-[0.95rem] leading-[1.8] text-cream/72 sm:max-w-[34ch]"
            >
              Nestled between Alpine peaks and the crystal waters of Lake Geneva, HAVEN offers an
              unparalleled retreat for those who demand nothing less than perfection.
            </motion.p>

            <motion.div variants={item} className="mt-10">
              <ActionLink href="#reserve" className="min-w-[15rem]">
                Reserve your stay
              </ActionLink>
            </motion.div>

            {/* Floating credentials, desktop only. */}
            <div className="pointer-events-none absolute -right-2 top-1/2 hidden h-[26rem] w-[44%] -translate-y-[46%] lg:block">
              <motion.div
                className="absolute right-0 top-0"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 1, ease: easeHero }}
              >
                <CredentialChip
                  icon={credentials[0].icon}
                  label={credentials[0].label}
                  delay="-3.4s"
                />
              </motion.div>
              <motion.div
                className="absolute left-0 top-[38%]"
                initial={reduce ? false : { opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.15, duration: 1, ease: easeHero }}
              >
                <CredentialChip
                  icon={credentials[1].icon}
                  label={credentials[1].label}
                  delay="-6.1s"
                />
              </motion.div>
              <motion.div
                className="absolute right-[7%] top-[72%]"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 1, ease: easeHero }}
              >
                <CredentialChip
                  icon={credentials[2].icon}
                  label={credentials[2].label}
                  accent={credentials[2].accent}
                  delay="-1.7s"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-[7.5rem] right-[var(--container-gutter)] hidden flex-col items-center gap-3 xl:flex">
          <span className="text-[0.55rem] uppercase tracking-[0.32em] text-cream/45 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative h-16 w-px overflow-hidden bg-cream/15">
            <span className="haven-scroll-cue absolute inset-0 block bg-gold" />
          </span>
        </div>

        {/* Amenity ticker */}
        <div className="relative border-t border-white/10 bg-navy-deep/72 backdrop-blur-md">
          <div
            className="haven-ticker overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold/60"
            tabIndex={0}
            aria-label="Hotel amenities — ticker"
          >
            <div className="haven-ticker-track flex">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1}
                  className={`flex shrink-0 ${copy === 1 ? 'haven-ticker-copy' : ''}`}
                >
                  {amenities.map((amenity) => (
                    <li
                      key={`${copy}-${amenity.label}`}
                      className="flex shrink-0 items-center gap-2.5 whitespace-nowrap border-l border-white/10 px-7 py-5 sm:px-14"
                    >
                      <Icon name={amenity.icon} className="size-[1.05rem] shrink-0 text-gold/85" />
                      <span className="font-display text-[1.02rem] italic text-cream/80">
                        {amenity.label}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

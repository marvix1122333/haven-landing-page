import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { site, suites } from '../data/site'
import { ActionLink } from '../components/ui/Button'
import { CalendarIcon, CheckIcon, ChevronDownIcon, PhoneIcon } from '../components/ui/icons'
import { Reveal } from '../components/ui/Reveal'

/**
 * Point this at a form endpoint (Formspree, Basin, a serverless route) to
 * receive requests. While it is empty the form confirms in place.
 */
const FORM_ENDPOINT = ''

type FormState = {
  name: string
  email: string
  checkIn: string
  checkOut: string
  guests: string
  suite: string
  request: string
}

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  suite: suites[0].name,
  request: '',
}

const today = new Date().toISOString().slice(0, 10)

function addDay(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + 1)
  return date.toISOString().slice(0, 10)
}

function formatDate(iso: string) {
  if (!iso) return '—'
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const inputClass =
  'mt-2 h-12 w-full border border-line-navy bg-white/[0.04] px-3.5 text-[0.82rem] text-cream placeholder:text-cream/25 transition-colors focus:border-gold/70 focus:bg-white/[0.06] focus:outline-none [color-scheme:dark]'

const labelClass = 'block text-[0.56rem] uppercase tracking-[0.2em] text-cream/50'

export function Reserve() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [pending, setPending] = useState(false)
  const confirmationRef = useRef<HTMLHeadingElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onSelectSuite = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail
      const suite = suites.find((item) => item.slug === slug)
      if (suite) setForm((previous) => ({ ...previous, suite: suite.name }))
    }
    window.addEventListener('haven:suite', onSelectSuite)
    return () => window.removeEventListener('haven:suite', onSelectSuite)
  }, [])

  useEffect(() => {
    if (sent) confirmationRef.current?.focus()
  }, [sent])

  const update = (key: keyof FormState, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    if (error) setError('')
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.name.trim()) {
      setError('Please tell us who the reservation is for.')
      errorRef.current?.focus()
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
      setError('Please add a valid email address so we can confirm your stay.')
      errorRef.current?.focus()
      return
    }
    if (!form.checkIn || !form.checkOut) {
      setError('Please choose your arrival and departure dates.')
      errorRef.current?.focus()
      return
    }
    if (form.checkOut <= form.checkIn) {
      setError('Your departure date must be after your arrival.')
      errorRef.current?.focus()
      return
    }

    setError('')
    setPending(true)

    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error('Request failed')
      }
      setSent(true)
    } catch {
      setError('Something went wrong sending your request. Please call us instead.')
      errorRef.current?.focus()
    } finally {
      setPending(false)
    }
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setSent(false)
    setError('')
  }

  return (
    <section id="reserve" className="bg-cream py-(--space-section) text-ink">
      <div className="container-site grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <Reveal>
            <p className="eyebrow">
              Reservations
              <span className="rule-gold w-10" />
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="mt-7 text-display text-ink">
              <span className="block">Begin Your</span>
              <span className="block italic text-gold">Journey</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[40ch] text-[0.94rem] leading-[1.85] text-ink-soft">
              Reserve your suite today and experience a century of Swiss hospitality. Complimentary
              airport transfer included with all bookings of three nights or more.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ActionLink
              href={site.phoneHref}
              className="mt-9 w-full"
              aria-label={`Call reservations on ${site.phone}`}
            >
              Call us: {site.phone}
            </ActionLink>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-6 text-[0.8rem] text-ink-muted">
              Prefer to write?{' '}
              <a
                href={`mailto:${site.email}`}
                className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
              >
                {site.email}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="bg-navy p-6 text-cream shadow-[0_40px_90px_-50px_rgba(10,25,40,0.65)] sm:p-9 lg:p-11">
            {sent ? (
              <div role="status">
                <span className="flex size-12 items-center justify-center rounded-full border border-gold/45 text-gold">
                  <CheckIcon className="size-5" />
                </span>
                <h3
                  ref={confirmationRef}
                  tabIndex={-1}
                  className="mt-7 font-display text-3xl leading-tight text-cream focus:outline-none"
                >
                  Request received
                </h3>
                <p className="mt-3 max-w-[42ch] text-[0.88rem] leading-[1.75] text-cream/65">
                  Thank you, {form.name.split(' ')[0]}. Our reservations team will confirm
                  availability by email within one business day.
                </p>

                <dl className="mt-8 space-y-3 border-t border-line-navy pt-6 text-[0.82rem]">
                  {[
                    ['Stay', `${formatDate(form.checkIn)} — ${formatDate(form.checkOut)}`],
                    ['Guests', `${form.guests} ${form.guests === '1' ? 'guest' : 'guests'}`],
                    ['Suite', form.suite],
                    ['Email', form.email],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6">
                      <dt className="text-[0.56rem] uppercase tracking-[0.18em] text-cream/40">
                        {label}
                      </dt>
                      <dd className="text-right text-cream/80">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={reset}
                    className="border border-gold/60 px-6 py-3.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Make another request
                  </button>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-2 py-3.5 text-[0.62rem] uppercase tracking-[0.18em] text-cream/55 transition-colors hover:text-gold"
                  >
                    <PhoneIcon className="size-4" />
                    {site.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="font-display text-[2rem] leading-tight text-cream">
                  Reserve a Suite
                </h3>

                <div
                  ref={errorRef}
                  role="alert"
                  tabIndex={-1}
                  aria-live="polite"
                  className={`mt-4 border px-3.5 py-3 text-[0.78rem] leading-relaxed focus:outline-none ${
                    error
                      ? 'border-[#b06a58]/60 bg-[#b06a58]/12 text-[#f0bdb0]'
                      : 'hidden border-transparent'
                  }`}
                >
                  {error}
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="res-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(event) => update('email', event.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="res-checkin" className={labelClass}>
                      Check in
                    </label>
                    <div className="relative">
                      <input
                        id="res-checkin"
                        name="checkIn"
                        type="date"
                        min={today}
                        value={form.checkIn}
                        onChange={(event) => update('checkIn', event.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <CalendarIcon className="pointer-events-none absolute bottom-3.5 right-3.5 size-4 text-cream/35" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="res-checkout" className={labelClass}>
                      Check out
                    </label>
                    <div className="relative">
                      <input
                        id="res-checkout"
                        name="checkOut"
                        type="date"
                        min={form.checkIn ? addDay(form.checkIn) : addDay(today)}
                        value={form.checkOut}
                        onChange={(event) => update('checkOut', event.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <CalendarIcon className="pointer-events-none absolute bottom-3.5 right-3.5 size-4 text-cream/35" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className={labelClass}>
                      Guests
                    </label>
                    <div className="relative">
                      <select
                        id="res-guests"
                        name="guests"
                        value={form.guests}
                        onChange={(event) => update('guests', event.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        {[1, 2, 3, 4, 5, 6].map((count) => (
                          <option key={count} value={String(count)}>
                            {count} {count === 1 ? 'guest' : 'guests'}
                          </option>
                        ))}
                      </select>
                      <ChevronDownIcon className="pointer-events-none absolute bottom-4 right-3.5 size-3.5 text-cream/40" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="res-suite" className={labelClass}>
                      Suite type
                    </label>
                    <div className="relative">
                      <select
                        id="res-suite"
                        name="suite"
                        value={form.suite}
                        onChange={(event) => update('suite', event.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        {suites.map((suite) => (
                          <option key={suite.slug} value={suite.name}>
                            {suite.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDownIcon className="pointer-events-none absolute bottom-4 right-3.5 size-3.5 text-cream/40" />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-request" className={labelClass}>
                      Special request
                    </label>
                    <textarea
                      id="res-request"
                      name="request"
                      rows={3}
                      placeholder="Anniversary, dietary needs…"
                      value={form.request}
                      onChange={(event) => update('request', event.target.value)}
                      className={`${inputClass} h-auto min-h-[5.5rem] resize-y py-3`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className="group mt-7 flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? 'Sending…' : 'Check availability'}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <p className="mt-4 text-center text-[0.68rem] leading-relaxed text-cream/35">
                  No payment is taken online. Our team confirms every stay personally.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export type ButtonVariant = 'gold' | 'outline' | 'quiet'

const base =
  'group inline-flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  gold: 'bg-gold px-7 py-4 text-navy-deep hover:bg-gold-deep',
  outline: 'border border-gold/70 px-7 py-[0.9rem] text-gold hover:bg-gold hover:text-navy-deep',
  quiet: 'border-b border-line pb-1.5 text-ink-muted hover:border-gold hover:text-gold',
}

export function buttonClass(variant: ButtonVariant = 'gold', className = '') {
  return `${base} ${variants[variant]} ${className}`.trim()
}

type WordmarkProps = {
  /** `light` is cream on dark surfaces, `dark` is navy on cream. */
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md'
  className?: string
}

/** Monogram (from the supplied logo) locked up with live-set wordmark text. */
export function Wordmark({ tone = 'light', size = 'sm', className = '' }: WordmarkProps) {
  const isLight = tone === 'light'

  return (
    <span
      className={`inline-flex select-none flex-col items-start ${
        size === 'md' ? 'gap-2' : 'gap-1.5'
      } ${isLight ? 'text-cream' : 'text-navy'} ${className}`}
    >
      <img
        src="/brand/monogram.png"
        alt=""
        width={56}
        height={42}
        className={size === 'md' ? 'h-10 w-auto' : 'h-[2.05rem] w-auto'}
        draggable={false}
      />
      <span
        className={`pl-0.5 font-medium uppercase leading-none ${
          size === 'md' ? 'text-[0.72rem] tracking-[0.52em]' : 'text-[0.58rem] tracking-[0.46em]'
        }`}
      >
        Haven
      </span>
    </span>
  )
}

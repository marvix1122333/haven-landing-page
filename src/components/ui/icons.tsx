import type { SVGProps } from 'react'
import type { IconName } from '../../data/site'

type IconProps = SVGProps<SVGSVGElement>

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function MountainIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.5 19 9 8.5l3.2 5.2L15 10l6.5 9z" />
      <path d="m6.6 13.2 2.4 1.1 1.9-1.4" />
    </Svg>
  )
}

export function WaveIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.5 9.5c1.6-2 3.2-2 4.8 0s3.2 2 4.8 0 3.2-2 4.8 0 3 2 4.6.4" />
      <path d="M2.5 14.5c1.6-2 3.2-2 4.8 0s3.2 2 4.8 0 3.2-2 4.8 0 3 2 4.6.4" />
    </Svg>
  )
}

export function DiningIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 18h18" />
      <path d="M4.5 18a7.5 7.5 0 0 1 15 0" />
      <path d="M12 10.5V9" />
      <circle cx="12" cy="8.2" r="0.9" />
    </Svg>
  )
}

export function SpaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4c2.2 2 3.3 4.2 3.3 6.4 0 2-1.3 3.6-3.3 5.6-2-2-3.3-3.6-3.3-5.6C8.7 8.2 9.8 6 12 4Z" />
      <path d="M4.5 11.5c2.6.2 4.6 1.4 6 3.5" />
      <path d="M19.5 11.5c-2.6.2-4.6 1.4-6 3.5" />
      <path d="M4 18.5c2.2-1.4 4.4-1.4 6.6 0M13.4 18.5c2.2-1.4 4.4-1.4 6.6 0" />
    </Svg>
  )
}

export function PlaneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M21.5 3.5 3 10.2l7.1 3.7 3.7 7.1z" />
      <path d="m21.5 3.5-11.4 10.4" />
    </Svg>
  )
}

export function AwardIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 5H5.5v1.5A3.5 3.5 0 0 0 9 10M16 5h2.5v1.5A3.5 3.5 0 0 1 15 10" />
      <path d="M12 13v3M9 20h6M10 20l.5-2.5h3L14 20" />
    </Svg>
  )
}

export function StarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.9l-5.3 2.7 1.1-5.8-4.3-4.1 5.9-.8z" />
    </Svg>
  )
}

export function StarSolidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.4l-5.7 2.9 1.1-6.3-4.6-4.5 6.4-.9z" />
    </svg>
  )
}

export function LeafIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 4c-4.5-1-8.4.2-10.9 2.7-2.6 2.6-2.7 6.6-.4 8.9s6.3 2.2 8.9-.4C20 12.7 21 8.5 20 4Z" />
      <path d="M4 20c1.5-4.5 4.4-7.7 9-9.5" />
    </Svg>
  )
}

const contentIcons: Record<IconName, (props: IconProps) => React.JSX.Element> = {
  mountain: MountainIcon,
  wave: WaveIcon,
  dining: DiningIcon,
  spa: SpaIcon,
  plane: PlaneIcon,
  award: AwardIcon,
  star: StarIcon,
  leaf: LeafIcon,
}

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = contentIcons[name]
  return <Component {...props} />
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m15 6-6 6 6 6" />
    </Svg>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 8h16M4 16h16" />
    </Svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Svg>
  )
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M9.6 5.4c-3.2 1.6-5 4.2-5 7.6V19h6.3v-6.2H7.4c0-1.9.9-3.3 2.9-4.3l-.7-3.1Zm9.2 0c-3.2 1.6-5 4.2-5 7.6V19h6.3v-6.2h-3.5c0-1.9.9-3.3 2.9-4.3l-.7-3.1Z" />
    </svg>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.2 3.5h3l1.4 3.7-2 1.3a12 12 0 0 0 6.9 6.9l1.3-2 3.7 1.4v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />
    </Svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="1" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
    </Svg>
  )
}

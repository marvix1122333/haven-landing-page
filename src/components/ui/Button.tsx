import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonClass } from './buttonStyles'
import type { ButtonVariant } from './buttonStyles'
import { ArrowRightIcon } from './icons'

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  arrow?: boolean
  children: ReactNode
}

export function ActionLink({
  variant = 'gold',
  arrow = true,
  className = '',
  children,
  ...props
}: ActionLinkProps) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow ? (
        <ArrowRightIcon className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </a>
  )
}

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  arrow?: boolean
  children: ReactNode
}

export function ActionButton({
  variant = 'gold',
  arrow = true,
  className = '',
  children,
  type = 'button',
  ...props
}: ActionButtonProps) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow ? (
        <ArrowRightIcon className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </button>
  )
}

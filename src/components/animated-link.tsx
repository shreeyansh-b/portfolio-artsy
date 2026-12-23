import { useState, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'

function ButtonLabel({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="button-label">{children}</span>
      <span className="button-wipe" aria-hidden="true">
        <span className="button-label">{children}</span>
      </span>
    </>
  )
}

function useButtonWipe() {
  const [interacted, setInteracted] = useState(false)
  return {
    'data-interacted': interacted || undefined,
    onPointerEnter: () => setInteracted(true),
    onFocus: () => setInteracted(true),
  }
}

export function AnimatedLink({ children, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const wipe = useButtonWipe()

  return (
    <a {...props} {...wipe} className={`round-link ${className}`}>
      <ButtonLabel>{children}</ButtonLabel>
    </a>
  )
}

type AnimatedRouteLinkProps = {
  children: ReactNode
  className?: string
} & (
  | { to: '/about' | '/work'; params?: never }
  | { to: '/notes/$slug'; params: { slug: string } }
)

export function AnimatedRouteLink({ children, className = '', ...route }: AnimatedRouteLinkProps) {
  const wipe = useButtonWipe()

  return (
    <Link {...route} {...wipe} className={`round-link ${className}`} resetScroll={true}>
      <ButtonLabel>{children}</ButtonLabel>
    </Link>
  )
}

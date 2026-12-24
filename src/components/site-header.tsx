import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Link } from '@tanstack/react-router'

import { AnimatedLink } from './animated-link'

const navigation = [
  { href: '/archive', label: 'Archive' },
  { href: '/notes', label: 'Notes' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
] as const

export function SiteHeader({ menuOpen, onMenuOpenChange }: Readonly<{
  menuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
}>) {
  const toggle = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    if (!menuOpen) return
    onMenuOpenChange(false)
    toggle.current?.focus()
  }

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) onMenuOpenChange(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [menuOpen, onMenuOpenChange])

  function handleMenuKeys(event: KeyboardEvent<HTMLElement>) {
    if (!menuOpen) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
      return
    }
    if (event.key !== 'Tab') return
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button'))
      .filter((control) => control.getClientRects().length > 0)
    const first = controls[0]
    const last = controls.at(-1)
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <header className="relative z-30 border-b border-ink/20 bg-cream/90 px-5 py-3.5 backdrop-blur md:px-8 md:py-4" onKeyDown={handleMenuKeys}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link className="group inline-flex items-baseline" onClick={closeMenu} resetScroll={true} to="/">
          <span className="font-display text-2xl italic tracking-tight">shreeyansh</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <Link className="nav-link" key={item.href} resetScroll={true} to={item.href}>
              {item.label}
            </Link>
          ))}
          <AnimatedLink href="https://github.com/shreeyansh-b" rel="noreferrer" target="_blank">
            GitHub <span aria-hidden="true">↗</span>
          </AnimatedLink>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          className="grid size-11 place-items-center text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta md:hidden"
          onClick={() => onMenuOpenChange(!menuOpen)}
          ref={toggle}
          type="button"
        >
          <span className="sr-only">{menuOpen ? 'Close navigation' : 'Open navigation'}</span>
          <span aria-hidden="true" className="grid size-10 place-items-center border border-ink/60 text-xl leading-none">{menuOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full h-[calc(100dvh-73px)] overflow-y-auto overscroll-contain border-b border-ink bg-plum px-6 py-8 text-cream md:hidden"
          id="mobile-navigation"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/55">Look around</p>
          <div className="mt-8 flex flex-col border-t border-cream/25">
            {navigation.map((item, index) => (
              <Link
                className="flex items-center justify-between border-b border-cream/25 py-5 font-display text-5xl italic focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                key={item.href}
                onClick={closeMenu}
                resetScroll={true}
                to={item.href}
              >
                {item.label}
                <span className="font-sans text-base not-italic">0{index + 1}</span>
              </Link>
            ))}
          </div>
          <a
            className="mt-10 inline-flex border border-cream px-4 py-3 text-sm uppercase tracking-[0.16em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            href="https://github.com/shreeyansh-b"
            rel="noreferrer"
            target="_blank"
          >
            GitHub ↗
          </a>
        </nav>
      ) : null}
    </header>
  )
}

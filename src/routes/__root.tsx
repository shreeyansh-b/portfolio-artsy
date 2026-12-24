import { useState, type ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { SiteFooter } from '../components/site-footer'
import { SiteHeader } from '../components/site-header'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    links: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        name: 'description',
        content: 'A personal archive of creative work, photographs, and notes.',
      },
      { title: 'shreeyansh' },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  const pathname = useLocation({ select: (location) => location.pathname })
  const prefersReducedMotion = useReducedMotion()

  return (
    <RootDocument>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={pathname}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="site-grain min-h-screen">
          <SiteHeader menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />
          <div inert={menuOpen}>
            {children}
            <SiteFooter />
          </div>
        </div>
        <Scripts />
      </body>
    </html>
  )
}

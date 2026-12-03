import React, { useEffect, useState } from 'react'
import { Link, useInRouterContext } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'

import { Logo } from './Logo'
import { Button } from './Button'
import { EASE } from './motion'
import { buildPath, SITEMAP, type Navigate, type PageKey } from './site'

export function SiteHeader({ current, onNavigate }: { current: PageKey; onNavigate?: Navigate }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const inRouter = useInRouterContext()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (k: PageKey) => {
    setOpen(false)
    onNavigate?.(k)
  }

  const isActive = (k: PageKey) =>
    current === k || (k === 'stories' && current === 'story') || (k === 'events' && current === 'event')

  const renderNavItem = (item: { key: PageKey; label: string }, mobile = false) => {
    const active = isActive(item.key)
    const cls = mobile
      ? `flex min-h-12 w-full items-center border-b border-line text-left t-h4 transition-colors duration-200 ${
          active ? 'text-brand' : 'text-navy'
        }`
      : `relative inline-flex items-center whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors duration-200 ${
          active ? 'text-brand' : 'text-navy-800 hover:bg-sand-100/80 hover:text-navy'
        }`

    const content = (
      <>
        {item.label}
        {!mobile && active && (
          <motion.span
            layoutId={reduce ? undefined : 'tuf-nav-indicator'}
            transition={{ duration: 0.35, ease: EASE }}
            aria-hidden
            className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-brand"
          />
        )}
      </>
    )

    if (inRouter) {
      return (
        <Link
          to={buildPath(item.key)}
          onClick={() => setOpen(false)}
          aria-current={active ? 'page' : undefined}
          className={cls}
        >
          {content}
        </Link>
      )
    }
    return (
      <button onClick={() => go(item.key)} aria-current={active ? 'page' : undefined} className={cls}>
        {content}
      </button>
    )
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ease-tuf ${
          scrolled
            ? 'border-b border-line bg-white/95 shadow-1 backdrop-blur-md'
            : 'border-b border-transparent bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center gap-4 px-5 transition-[height] duration-300 ease-tuf sm:gap-6 sm:px-8 ${
            scrolled ? 'h-16' : 'h-20'
          }`}
        >
          {inRouter ? (
            <Link
              to="/"
              onClick={() => setOpen(false)}
              aria-label="Tosin Umoren Foundation — home"
              className="-ml-1 shrink-0 rounded-md p-1"
            >
              <Logo className={scrolled ? 'h-9 transition-[height] duration-300 ease-tuf' : 'h-11 transition-[height] duration-300 ease-tuf'} />
            </Link>
          ) : (
            <button
              onClick={() => go('home')}
              aria-label="Tosin Umoren Foundation — home"
              className="-ml-1 shrink-0 rounded-md p-1"
            >
              <Logo className={scrolled ? 'h-9' : 'h-11'} />
            </button>
          )}

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {SITEMAP.map((item) => (
                <li key={item.key}>{renderNavItem(item, false)}</li>
              ))}
            </ul>
          </nav>

          <Button
            size={scrolled ? 'sm' : 'md'}
            onClick={() => go('donate')}
            className="ml-auto lg:ml-2"
            aria-current={current === 'donate' ? 'page' : undefined}
          >
            <Heart className="h-4 w-4" aria-hidden /> Donate
          </Button>

          <button
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy transition-colors hover:bg-sand-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Main"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden"
            >
              <ul>
                {SITEMAP.map((item) => (
                  <li key={item.key}>{renderNavItem(item, true)}</li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

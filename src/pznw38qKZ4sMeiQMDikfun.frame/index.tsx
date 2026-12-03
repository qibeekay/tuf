import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { Button } from '../shared/tuf/Button'
import { PROGRAMME_MEDIA } from '../shared/tuf/media'
import { EASE, Reveal } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { PROGRAMMES, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Programmes(props: Props) {
  const { openProgramme, onNavigate } = { ...args, ...props }
  const [open, setOpen] = useState<string | null>(openProgramme)
  const [selectedNav, setSelectedNav] = useState<string>(openProgramme ?? PROGRAMMES[0].id)
  const reduce = useReducedMotion()

  usePageMeta(
    'Programmes — Tosin Umoren Foundation',
    'Explore our five family-centred programmes: special needs support, parent and caregiver support, community outreach, older citizens, and public awareness.'
  )

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="programmes" onNavigate={onNavigate} />
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 lg:pt-20">
          <Reveal>
            <p className="t-small font-semibold text-brand">Our programmes</p>
            <h1 className="mt-3 max-w-4xl t-h1 text-navy">
              What we do: five programmes built around the child and the family
            </h1>
            <p className="mt-5 measure t-lead text-muted">
              Each programme has its own team, budget line and reporting. Choose one to read what it does and how to support it.
            </p>
          </Reveal>

          <nav aria-label="Programmes on this page" className="mt-8 flex flex-wrap gap-2">
            {PROGRAMMES.map((p) => {
              const active = selectedNav === p.id
              return (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  onClick={() => {
                    setOpen(p.id)
                    setSelectedNav(p.id)
                  }}
                  className={`relative inline-flex min-h-11 items-center rounded-full px-4 t-small font-semibold transition-colors duration-200 ${
                    active ? 'text-white' : 'text-navy ring-1 ring-inset ring-line-strong hover:bg-sand-50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reduce ? undefined : 'prog-anchor-pill'}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-navy"
                      aria-hidden
                    />
                  )}
                  <span className="relative z-10">{p.name}</span>
                </a>
              )
            })}
          </nav>
        </section>

        <div className="border-t border-line">
          {PROGRAMMES.map((p, i) => (
            <section
              key={p.id}
              id={p.id}
              aria-labelledby={`${p.id}-h`}
              className={`border-b border-line last:border-b-0 ${i % 2 ? 'bg-sand-50' : 'bg-white'}`}
            >
              <Reveal className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center lg:gap-16 lg:py-22">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <div className="overflow-hidden rounded-xl border border-line/70">
                    <MediaFrame
                      id={PROGRAMME_MEDIA[p.id]}
                      ratio="5 / 4"
                      priority={i === 0}
                      sizes="(max-width: 768px) 100vw, 560px"
                    />
                  </div>
                </div>
                <div>
                  <p className="t-small font-semibold text-brand">0{i + 1} · {p.name}</p>
                  <h2 id={`${p.id}-h`} className="mt-2 t-h2 text-navy">{p.headline}</h2>
                  <p className="mt-4 measure t-body text-muted">{p.body}</p>

                  <div className="mt-6 border-y border-line">
                    <button
                      aria-expanded={open === p.id}
                      aria-controls={`${p.id}-more`}
                      onClick={() => setOpen(open === p.id ? null : p.id)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 text-left t-h4 text-navy"
                    >
                      What this programme does
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ease-tuf ${
                          open === p.id ? 'rotate-180' : ''
                        }`}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open === p.id && (
                        <motion.ul
                          id={`${p.id}-more`}
                          initial={reduce ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="space-y-2 pb-5"
                        >
                          {p.does.map((d) => (
                            <li key={d} className="flex gap-3 t-body text-ink">
                              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button onClick={() => onNavigate?.('donate')}>Fund this programme</Button>
                    <Button variant="secondary" onClick={() => onNavigate?.('stories', { programme: p.id })}>
                      Stories <ArrowRight className="tuf-arrow h-4 w-4" aria-hidden />
                    </Button>
                  </div>
                </div>
              </Reveal>
            </section>
          ))}
        </div>

        <section className="border-t border-line bg-sand-50">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="t-h2 text-navy">Is your child struggling to learn, focus or communicate?</h2>
              <p className="mt-2 measure t-body text-muted">
                Tell us a little about your family. A member of the team will reply within 2 working days.
              </p>
            </div>
            <Button size="lg" onClick={() => onNavigate?.('contact', { topic: 'support' })}>
              Request support
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  openProgramme: 'special-needs',
}

export const argTypes = {
  openProgramme: {
    control: 'select',
    options: ['special-needs', 'parents', 'outreach', 'older-citizens', 'awareness'],
  },
}

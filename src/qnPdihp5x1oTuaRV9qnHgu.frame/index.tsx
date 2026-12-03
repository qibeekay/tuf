import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { EventCard } from '../shared/tuf/Cards'
import { Button } from '../shared/tuf/Button'
import { EASE, Reveal } from '../shared/tuf/motion'
import { CardSkeletons, EmptyState, ErrorState, type LoadState } from '../shared/tuf/ContentStates'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { EVENTS, STATES, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate; onOpenEvent?: (slug: string) => void }

export default function Events(props: Props) {
  const { state, when: initialWhen, onNavigate, onOpenEvent } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [when, setWhen] = useState(initialWhen)
  const [where, setWhere] = useState<string>('all')
  const [override, setOverride] = useState<LoadState | null>(null)
  const s = (override ?? state) as LoadState
  const list = EVENTS.filter(
    (e) => (when === 'upcoming' ? e.upcoming : !e.upcoming) && (where === 'all' || e.state === where)
  )

  usePageMeta(
    'Events & Outreaches — Tosin Umoren Foundation',
    'Free community outreaches, parent support sessions and awareness talks across Lagos, Oyo, Osun and Ekiti States.'
  )

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="events" onNavigate={onNavigate} />
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 lg:pt-20">
          <Reveal>
            <p className="t-small font-semibold text-brand">Events</p>
            <h1 className="mt-2 max-w-3xl t-h1 text-navy">Outreaches and events</h1>
            <p className="mt-5 measure t-lead text-muted">
              Free community outreaches, parent sessions and awareness talks across Lagos, Oyo, Osun and Ekiti. Anyone is welcome; volunteers are always needed.
            </p>
          </Reveal>
        </section>

        <section aria-label="Event list" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div role="tablist" aria-label="Upcoming or past" className="inline-flex w-fit rounded-full bg-sand-100 p-1">
                {(['upcoming', 'past'] as const).map((w) => {
                  const active = when === w
                  return (
                    <button
                      key={w}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWhen(w)}
                      className={`relative min-h-10 rounded-full px-5 t-small font-semibold capitalize transition-colors duration-200 ${
                        active ? 'text-navy' : 'text-muted hover:text-navy'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={reduce ? undefined : 'events-when-pill'}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="absolute inset-0 rounded-full bg-white shadow-1"
                          aria-hidden
                        />
                      )}
                      <span className="relative z-10">{w}</span>
                    </button>
                  )
                })}
              </div>

              <fieldset className="flex flex-wrap items-center gap-2">
                <legend className="sr-only">Filter by state</legend>
                {['all', ...STATES].map((st) => {
                  const active = where === st
                  return (
                    <button
                      key={st}
                      aria-pressed={active}
                      onClick={() => setWhere(st)}
                      className={`relative min-h-10 rounded-full px-4 t-small font-semibold transition-colors duration-200 ${
                        active ? 'text-white' : 'text-navy ring-1 ring-inset ring-line-strong hover:bg-sand-50'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={reduce ? undefined : 'events-state-pill'}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="absolute inset-0 rounded-full bg-navy"
                          aria-hidden
                        />
                      )}
                      <span className="relative z-10">{st === 'all' ? 'All states' : st}</span>
                    </button>
                  )
                })}
              </fieldset>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${when}-${where}-${s}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              >
                {s === 'loading' && <CardSkeletons count={3} ratio="3 / 2" />}
                {s === 'error' && <ErrorState what="events" onRetry={() => setOverride('populated')} />}
                {(s === 'empty' || (s === 'populated' && list.length === 0)) && (
                  <EmptyState
                    title={where === 'all' ? 'The next outreach is being planned' : `No ${when} events in ${where} yet`}
                    body="We confirm dates with each community first. Volunteer or sponsor, and we’ll tell you as soon as a date is set."
                    action={<Button onClick={() => onNavigate?.('contact', { topic: 'sponsor' })}>Sponsor an outreach</Button>}
                    secondary={<Button variant="secondary" onClick={() => onNavigate?.('contact', { topic: 'volunteer' })}>Volunteer</Button>}
                  />
                )}
                {s === 'populated' &&
                  list.map((e) => <EventCard key={e.slug} event={e} onOpen={() => onOpenEvent?.(e.slug)} />)}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'populated',
  when: 'upcoming',
}

export const argTypes = {
  state: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
  when: { control: 'radio', options: ['upcoming', 'past'] },
}

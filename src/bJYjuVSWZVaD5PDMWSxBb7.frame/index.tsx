import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { Button } from '../shared/tuf/Button'
import { GALLERY_MEDIA } from '../shared/tuf/media'
import { EASE, Reveal } from '../shared/tuf/motion'
import { CardSkeletons, EmptyState, ErrorState, type LoadState } from '../shared/tuf/ContentStates'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { STATES, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Gallery(props: Props) {
  const { state, onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [where, setWhere] = useState('all')
  const [open, setOpen] = useState<number | null>(null)
  const [override, setOverride] = useState<LoadState | null>(null)
  const s = (override ?? state) as LoadState
  const list = GALLERY_MEDIA.filter((p) => where === 'all' || p.state === where)

  usePageMeta(
    'Gallery — Tosin Umoren Foundation',
    'Photographs from community outreach, inclusive learning, caregiver sessions and older citizens visits across Lagos, Oyo, Osun and Ekiti States.'
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="gallery" onNavigate={onNavigate} />
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 lg:pt-20">
          <Reveal>
            <p className="t-small font-semibold text-brand">Gallery</p>
            <h1 className="mt-2 t-h1 text-navy">Gallery</h1>
            <p className="mt-4 measure t-lead text-muted">
              Photos from our outreaches and programmes, shared with the consent of the people in them. Demo visuals are shown until TUF uploads real event photography.
            </p>
          </Reveal>

          <fieldset className="mt-8 flex flex-wrap gap-2">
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
                      layoutId={reduce ? undefined : 'gallery-state-pill'}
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
        </section>

        <section aria-label="Photos" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.ul
              key={`${where}-${s}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
            >
              {s === 'loading' && <CardSkeletons count={8} ratio="1 / 1" />}
              {s === 'error' && <ErrorState what="the gallery" onRetry={() => setOverride('populated')} />}
              {s === 'empty' && (
                <EmptyState
                  title="Photos from our next outreach will appear here"
                  body="In the meantime, read the stories behind our work."
                  action={<Button onClick={() => onNavigate?.('stories')}>Read impact stories</Button>}
                />
              )}
              {s === 'populated' &&
                list.map((p, i) => (
                  <li key={p.id} className={i % 5 === 0 ? 'col-span-2 row-span-2' : ''}>
                    <button
                      onClick={() => setOpen(GALLERY_MEDIA.indexOf(p))}
                      className="group block w-full overflow-hidden rounded-lg border border-line/70 text-left"
                      aria-label={`Open photo: ${p.label}`}
                    >
                      <MediaFrame
                        id={p.id}
                        ratio="1 / 1"
                        hoverZoom
                        sizes={i % 5 === 0 ? '(max-width: 768px) 100vw, 600px' : '(max-width: 768px) 50vw, 300px'}
                      />
                    </button>
                    <p className="mt-2 t-caption text-muted">
                      {p.label} · {p.state}
                    </p>
                  </li>
                ))}
            </motion.ul>
          </AnimatePresence>
        </section>

        <AnimatePresence>
          {open !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              className="fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-5 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
              onClick={() => setOpen(null)}
            >
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="w-full max-w-3xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="overflow-hidden rounded-lg">
                  <MediaFrame
                    id={GALLERY_MEDIA[open].id}
                    ratio="3 / 2"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 text-white">
                  <p className="t-small">
                    {GALLERY_MEDIA[open].label} · {GALLERY_MEDIA[open].state} State
                  </p>
                  <button
                    autoFocus
                    onClick={() => setOpen(null)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-transform duration-200 hover:scale-105"
                    aria-label="Close photo"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'populated',
}

export const argTypes = {
  state: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
}

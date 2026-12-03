import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { MediaFrame } from '../../shared/tuf/MediaFrame'
import { STATE_MEDIA } from '../../shared/tuf/media'
import { EASE, Reveal } from '../../shared/tuf/motion'
import { EVENTS, programmeName, STATES, type Navigate, type StateName } from '../../shared/tuf/site'

const DETAIL: Record<StateName, { city: string; programmes: string[]; pos: { x: number; y: number } }> = {
  Lagos: { city: 'Lagos', programmes: ['special-needs', 'parents', 'awareness'], pos: { x: 18, y: 78 } },
  Oyo: { city: 'Ibadan and surrounding communities', programmes: ['outreach', 'special-needs'], pos: { x: 32, y: 34 } },
  Osun: { city: 'Osogbo and surrounding communities', programmes: ['parents', 'awareness'], pos: { x: 58, y: 50 } },
  Ekiti: { city: 'Ado-Ekiti and surrounding communities', programmes: ['older-citizens', 'outreach'], pos: { x: 82, y: 38 } },
}

export function WhereWeWork({ onNavigate }: { onNavigate?: Navigate }) {
  const [active, setActive] = useState<StateName>('Lagos')
  const reduce = useReducedMotion()
  const d = DETAIL[active]
  const upcoming = EVENTS.filter((e) => e.state === active && e.upcoming).length

  return (
    <section aria-labelledby="where-h" className="border-t border-line bg-sand-50">
      <div className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
        <Reveal>
          <p className="t-small font-semibold text-brand">South-west Nigeria</p>
          <h2 id="where-h" className="mt-2 t-h2 text-navy">Where we work</h2>
          <p className="mt-2 measure t-body text-muted">
            Four states in south-west Nigeria. Choose a state to see what happens there.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          <div>
            {/* Schematic locator: positions are indicative, not to scale */}
            <div className="relative aspect-[5/3] w-full rounded-lg border border-line bg-white" aria-hidden>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline
                  points={STATES.map((s) => `${DETAIL[s].pos.x},${DETAIL[s].pos.y}`).join(' ')}
                  fill="none"
                  stroke="var(--tuf-sand-300)"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              {STATES.map((s) => (
                <span
                  key={s}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${DETAIL[s].pos.x}%`, top: `${DETAIL[s].pos.y}%` }}
                >
                  <span
                    className={`block rounded-full transition-[transform,background-color] duration-300 ease-tuf ${
                      s === active ? 'h-4.5 w-4.5 scale-110 bg-brand ring-4 ring-brand-100' : 'h-3 w-3 bg-navy-500'
                    }`}
                  />
                  <span
                    className={`absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap t-caption font-semibold ${
                      s === active ? 'text-brand' : 'text-navy-700'
                    }`}
                  >
                    {s}
                  </span>
                </span>
              ))}
            </div>

            <div role="radiogroup" aria-label="Choose a state" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STATES.map((s) => {
                const isSelected = s === active
                return (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setActive(s)}
                    className={`relative min-h-11 rounded-full t-small font-semibold transition-colors duration-200 ${
                      isSelected ? 'text-white' : 'bg-white text-navy ring-1 ring-inset ring-line-strong hover:bg-sand-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reduce ? undefined : 'where-state-pill'}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-navy"
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10">{s}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="grid gap-6 sm:grid-cols-[1fr_1fr]"
              aria-live="polite"
            >
              <div className="overflow-hidden rounded-lg border border-line/70">
                <MediaFrame
                  id={STATE_MEDIA[active]}
                  ratio="4 / 3"
                  sizes="(max-width: 640px) 100vw, 360px"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="t-h3 text-navy">{active} State</h3>
                <p className="mt-1 t-small text-muted">{d.city}</p>
                <h4 className="mt-6 t-caption font-semibold text-subtle">Programmes here</h4>
                <ul className="mt-2 space-y-1.5">
                  {d.programmes.map((p) => (
                    <li key={p} className="t-body text-ink">
                      {programmeName(p)}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 t-small text-navy">
                  <span className="font-semibold">{upcoming}</span> upcoming {upcoming === 1 ? 'event' : 'events'}
                </p>
                <button
                  onClick={() => onNavigate?.('events')}
                  className="tuf-link mt-auto min-h-11 self-start pt-4 t-small font-semibold text-brand"
                >
                  Events in {active} <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-6 t-caption text-subtle">Programme mix per state shown for layout; TUF to confirm.</p>
      </div>
    </section>
  )
}

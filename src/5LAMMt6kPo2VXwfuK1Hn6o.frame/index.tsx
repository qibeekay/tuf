import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { StoryCard } from '../shared/tuf/Cards'
import { Button } from '../shared/tuf/Button'
import { Counter, EASE, Reveal } from '../shared/tuf/motion'
import { CardSkeletons, EmptyState, ErrorState, type LoadState } from '../shared/tuf/ContentStates'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { IMPACT_STATS, PROGRAMMES, STATES, STORIES, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate; onOpenStory?: (slug: string) => void }

export default function Stories(props: Props) {
  const { state, programme: initialProgramme, onNavigate, onOpenStory } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [programme, setProgramme] = useState(initialProgramme)
  const [where, setWhere] = useState('all')
  const [override, setOverride] = useState<LoadState | null>(null)
  const s = (override ?? state) as LoadState
  const list = STORIES.filter(
    (x) => (programme === 'all' || x.programme === programme) && (where === 'all' || x.state === where)
  )
  const featured = list.find((x) => x.featured)
  const rest = list.filter((x) => x !== featured)

  usePageMeta(
    'Impact & Stories — Tosin Umoren Foundation',
    'Read stories of progress and community impact shared with the consent of families across Lagos, Oyo, Osun and Ekiti States.'
  )

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="stories" onNavigate={onNavigate} />
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 lg:pt-20">
          <Reveal>
            <p className="t-small font-semibold text-brand">Impact &amp; stories</p>
            <h1 className="mt-2 max-w-3xl t-h1 text-navy">Impact and stories from the families we serve</h1>
            <p className="mt-5 measure t-lead text-muted">
              Every story is shared with the family’s consent. Some names are changed to protect children.
            </p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 lg:grid-cols-4">
            {IMPACT_STATS.map((st) => (
              <div key={st.key}>
                <dt className="t-small text-muted">{st.label}</dt>
                <dd
                  className={`mt-1 font-display font-bold text-navy ${
                    st.value === null ? 't-h4 text-subtle' : 'text-4xl'
                  }`}
                >
                  <Counter value={st.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="list-h" className="border-t border-line bg-sand-50">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
            <h2 id="list-h" className="sr-only">Stories</h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Select
                id="f-prog"
                label="Programme"
                value={programme}
                onChange={setProgramme}
                options={[
                  ['all', 'All programmes'],
                  ...PROGRAMMES.map((p) => [p.id, p.name] as [string, string]),
                ]}
              />
              <Select
                id="f-state"
                label="State"
                value={where}
                onChange={setWhere}
                options={[['all', 'All states'], ...STATES.map((x) => [x, x] as [string, string])]}
              />
              {s === 'populated' && (
                <p className="t-small text-muted sm:ml-auto" aria-live="polite">
                  {list.length} {list.length === 1 ? 'story' : 'stories'}
                </p>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${programme}-${where}-${s}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
              >
                {s === 'loading' && <CardSkeletons count={6} />}
                {s === 'error' && <ErrorState what="stories" onRetry={() => setOverride('populated')} />}
                {s === 'empty' && (
                  <EmptyState
                    title="Stories are coming soon"
                    body="We publish a story only once the family has agreed. Subscribe at the bottom of the page to be the first to read them."
                    action={<Button onClick={() => onNavigate?.('programmes')}>See our programmes</Button>}
                  />
                )}
                {s === 'populated' && list.length === 0 && (
                  <EmptyState
                    title="No stories match these filters yet"
                    body="Try another programme or state."
                    action={
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setProgramme('all')
                          setWhere('all')
                        }}
                      >
                        Clear filters
                      </Button>
                    }
                  />
                )}
                {s === 'populated' && featured && (
                  <div className="md:col-span-2">
                    <StoryCard story={featured} large onOpen={() => onOpenStory?.(featured.slug)} />
                  </div>
                )}
                {s === 'populated' &&
                  rest.map((x) => <StoryCard key={x.slug} story={x} onOpen={() => onOpenStory?.(x.slug)} />)}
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
  programme: 'all',
}

export const argTypes = {
  state: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
  programme: {
    control: 'select',
    options: ['all', 'special-needs', 'parents', 'outreach', 'older-citizens', 'awareness'],
  },
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  options: [string, string][]
}) {
  return (
    <div className="min-w-0 sm:w-64">
      <label htmlFor={id} className="mb-1.5 block t-small font-semibold text-navy">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="tuf-input min-h-12 w-full rounded-md border border-line-strong bg-white px-4 t-body text-ink"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  )
}
